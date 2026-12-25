import { NextRequest, NextResponse } from 'next/server';
import { EXANI_QUESTIONS, type ExaniArea, type ExaniQuestion } from '@/lib/exani-data';
import { ensurePostgresSchema, getDatabaseMode, getPgPool } from '@/lib/db';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session';
import { getSupabaseAdmin } from '@/lib/supabase';

const headers={'Cache-Control':'private, no-store'};
const preview=()=>NextResponse.json({
    total:4,baseCount:4,customCount:0,preview:true,
    questions:[0,13,26,38].map(i=>EXANI_QUESTIONS[i]),
},{headers});

async function entitled(id:string){
    if(getDatabaseMode()==='postgres'){
        await ensurePostgresSchema();
        const pool=getPgPool();
        if(!pool)return false;
        const result=await pool.query(`SELECT 1 FROM users u WHERE u.id=$1 AND (
            (u.is_premium AND (u.premium_expires_at IS NULL OR u.premium_expires_at>now()))
            OR EXISTS (SELECT 1 FROM module_access m WHERE m.user_id=u.id AND m.module_id='exani_prep'
            AND m.access_type='purchased' AND (m.expires_at IS NULL OR m.expires_at>now())))`,[id]);
        return result.rows.length>0;
    }
    if(getDatabaseMode()!=='supabase')return false;
    const db=getSupabaseAdmin();
    if(!db)throw Error('Acceso no disponible');
    const [account,grant]=await Promise.all([
        db.from('users').select('is_premium,premium_expires_at').eq('id',id).maybeSingle(),
        db.from('module_access').select('expires_at').eq('user_id',id).eq('module_id','exani_prep').eq('access_type','purchased').maybeSingle()
    ]);
    const current=(date:string|null)=>date===null||Date.parse(date)>Date.now();
    if(account.data?.is_premium && current(account.data.premium_expires_at))return true;
    if(grant.data && current(grant.data.expires_at))return true;
    if(account.error||grant.error)throw Error('Acceso no disponible');
    return false;
}

export async function GET(request: NextRequest) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = await verifySessionToken(token);
    if (!session) {
        return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
    }

    try {
        if(session.user.role!=='admin' && (session.user.role!=='student'||!(await entitled(session.user.id))))return preview();
        let customQuestions: ExaniQuestion[] = [];

        if (getDatabaseMode() === 'postgres') {
            await ensurePostgresSchema();
            const pool = getPgPool();
            if (pool) {
                const res = await pool.query<{
                    id: string;
                    area: ExaniArea;
                    difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
                    question: string;
                    options: string[];
                    correct_index: number;
                    explanation: string;
                }>(
                    `SELECT id, area, difficulty, question, options, correct_index, explanation
                     FROM exani_questions
                     WHERE active = true
                     ORDER BY created_at DESC`
                );

                customQuestions = res.rows.map((r, idx) => ({
                    id: `custom-${r.id}`,
                    number: EXANI_QUESTIONS.length + idx + 1,
                    area: r.area,
                    difficulty: r.difficulty,
                    question: r.question,
                    options: Array.isArray(r.options) ? r.options : [],
                    correctIndex: Number(r.correct_index),
                    explanation: r.explanation,
                    source: 'custom',
                }));
            }
        }

        const allQuestions = [...customQuestions, ...EXANI_QUESTIONS];
        return NextResponse.json({
            total: allQuestions.length,
            baseCount: EXANI_QUESTIONS.length,
            customCount: customQuestions.length,
            questions: allQuestions,
        },{headers});
    } catch {
        return NextResponse.json({error:'No se pudo verificar el acceso. Reintenta sin volver a pagar.'},{status:503,headers});
    }
}
