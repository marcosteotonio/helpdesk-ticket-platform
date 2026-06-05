export const product = {
    "slug": "helpdesk-ticket-platform",
    "title": "Helpdesk Ticket Platform",
    "domain": "operações de suporte B2B",
    "accent": "oklch(60% 0.14 65)",
    "entities": [
        "Tickets",
        "SLAs",
        "Clientes",
        "Comentários"
    ],
    "features": [
        "Fila por prioridade",
        "SLA calculado",
        "Comentários internos",
        "Painel administrativo"
    ],
    "api": "tickets"
};
export const records = product.entities.map((name, index) => ({ id: index + 1, name, status: index % 2 === 0 ? 'Operacional' : 'Em revisão', owner: ['Operações', 'Produto', 'Suporte', 'Financeiro'][index % 4] }));
