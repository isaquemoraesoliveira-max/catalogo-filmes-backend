function cabecalhosJSON() {
    return{
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Orgin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
    };
}

function enviarJSON(res, statusCode, dados) {
    res.writeHead(statusCode, cabecalhosJSON());
    res.end(JSON.stringify(dados, null, 2));
}

function responderOptions(res) {
    res.writeHead(204, cabecalhosJSON());
    res.end();
}

function lerCorpo(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", (parte) => {
            body += parte.toString();
        
            if (body.length > 1000000) {
                reject(new Error("Corpo de requisicao muito grande."));
                req.destroy();
            }
        });

        req.on("end", () => {
            resolve(body);
        });

        req.on("error", (erro) => {
            reject(erro);
        });
    });
}

module.exports = (
    enviarJSON,
    responderOptions,
    lerCorpo
);