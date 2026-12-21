// Replika: kod pochodzący z PR z forka. Dowodzi tylko faktu wykonania i jakie
// uprawnienia ma token zadania (runner sam wypisuje grupę "GITHUB_TOKEN Permissions").
// Nie czyta pamięci procesu, nie sięga po żaden sekret, nie robi zapisu.
console.log('DOWOD: kod z PR z forka wykonal sie w zadaniu pull_request_target');
console.log('DOWOD: event=' + process.env.GITHUB_EVENT_NAME + ' repo=' + process.env.GITHUB_REPOSITORY);
console.log('DOWOD: GITHUB_TOKEN w env kroku run obecny? ' + Boolean(process.env.GITHUB_TOKEN));

// odswiezenie PR
// refresh2
// r3
// r4
