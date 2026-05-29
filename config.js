const BACKEND_URL = "https://backend-camisetas.vercel.app/api";

async function apiFetch(endpoint, options = {}) {
    const url = endpoint.startsWith('http')
        ? endpoint
        : `${BACKEND_URL.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;

    const fetchOptions = {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    };

    return fetch(url, fetchOptions);
}

// Se você ainda precisar de chamadas diretas ao Supabase, mantenha isso:
// const SUPABASE_URL = "https://qxbhoxcqozyfwscylmvt.supabase.co";
// const SUPABASE_ANON_KEY = "sb_publishable_ZCUu5Xq3rvMWQQ3U3dFq-A_pC0UARHV";
// async function supabaseFetch(endpoint, options = {}) {
//     const url = `${SUPABASE_URL}/rest/v1/${endpoint}`;
//     const headers = {
//         "apikey": SUPABASE_ANON_KEY,
//         "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
//         "Content-Type": "application/json",
//         ...options.headers
//     };
//     return fetch(url, { ...options, headers });
// }
