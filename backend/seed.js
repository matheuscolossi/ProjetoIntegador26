const db = require('./src/database');

const mantosSagrados = [
    // === SELEÇÕES ===
    { name: 'Camisa do Brasil - Copa 1994 Away', price: 209.90, category: 'Seleções', image: 'https://fakeimg.pl/400x500/009b3a/fff?text=Brasil+94' },
    { name: 'Camisa Nigéria - Home 1994', price: 199.90, category: 'Seleções', image: 'https://fakeimg.pl/400x500/008751/fff?text=Nigeria+94' },
    { name: 'Camisa Colombia - 2014 Home', price: 209.90, category: 'Seleções', image: 'https://fakeimg.pl/400x500/fcd116/000?text=Colombia+14' },
    { name: 'Camisa Alemanha - 2014 Away', price: 183.91, category: 'Seleções', image: 'https://fakeimg.pl/400x500/000000/fff?text=Alemanha+14' },
    { name: 'Camisa Argentina - 50 Anos', price: 209.90, category: 'Seleções', image: 'https://fakeimg.pl/400x500/43a1d5/fff?text=Argentina' },
    
    // === INTERNACIONAIS (Antes estavam como Retrô) ===
    { name: 'Camisa Barcelona - 2015/2016 Third', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/004d98/edbb00?text=Barca+15' },
    { name: 'Camisa Manchester City - 2013/2014 Home', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/6cabdd/fff?text=City+13' },
    { name: 'Camisa Atlético de Madrid - 2010/2011 Home', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/cb3524/fff?text=Atleti+10' },
    { name: 'Camisa Inter de Milão - 2002/2003 Home', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/00529f/000?text=Inter+02' },
    { name: 'Camisa Arsenal - 2005/2006 Home (O2)', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/ef0107/fff?text=Arsenal+05' },
    { name: 'Camisa Milan - 2003/2004 Home', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/fb090b/000?text=Milan+03' },
    { name: 'Camisa Roma - 1999/2000 Home', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/8e1f2f/f0bc42?text=Roma+99' },
    { name: 'Camisa Juventus - 1999/2000 Home', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/000000/fff?text=Juve+99' },
    { name: 'Camisa Celtic - 2006/2007 Away', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/015c36/fff?text=Celtic+06' },
    { name: 'Camisa Sevilla - 1991/1992 Home', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/ffffff/d10f1e?text=Sevilla+91' },
    { name: 'Camisa Manchester United - 2006/2007', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/da291c/fff?text=United+06' },
    { name: 'Camisa Real Madrid - 1994/1995', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/ffffff/00529f?text=Madrid+94' },
    { name: 'Camisa Boca Juniors - 2000', price: 209.90, category: 'Internacionais', image: 'https://fakeimg.pl/400x500/001a5b/cab600?text=Boca+00' },
    
    // === BRASILEIRÃO ===
    { name: 'Camisa Palmeiras - 1997 Away', price: 209.90, category: 'Brasileirão', image: 'https://fakeimg.pl/400x500/006437/fff?text=Palmeiras+97' },
    { name: 'Camisa Vasco da Gama - 1988 Away', price: 209.90, category: 'Brasileirão', image: 'https://fakeimg.pl/400x500/ffffff/000?text=Vasco+88' },
    { name: 'Camisa Botafogo - 1995 Away', price: 209.90, category: 'Brasileirão', image: 'https://fakeimg.pl/400x500/000000/fff?text=Botafogo+95' },
    { name: 'Camisa Flamengo - 1995 Away', price: 183.91, category: 'Brasileirão', image: 'https://fakeimg.pl/400x500/c60c30/000?text=Flamengo+95' },
    { name: 'Camisa São Paulo - 1993 Home', price: 193.11, category: 'Brasileirão', image: 'https://fakeimg.pl/400x500/ffffff/000?text=Sao+Paulo+93' },
    { name: 'Camisa Fluminense - 2012 Third', price: 193.11, category: 'Brasileirão', image: 'https://fakeimg.pl/400x500/8a1538/105d38?text=Flu+12' },

    // === LANÇAMENTOS 24/25 ===
    { name: 'Camisa Real Madrid 24/25 Titular', price: 149.90, category: 'Lançamentos', image: 'https://fakeimg.pl/400x500/ffffff/000?text=Madrid+24/25' },
    { name: 'Camisa Barcelona 24/25 Away', price: 159.90, category: 'Lançamentos', image: 'https://fakeimg.pl/400x500/000000/edbb00?text=Barca+24/25' },
    { name: 'Camisa Arsenal 24/25 Home', price: 169.90, category: 'Lançamentos', image: 'https://fakeimg.pl/400x500/ef0107/fff?text=Arsenal+24/25' }
];

db.serialize(() => {
    db.run(`DELETE FROM products`);
    const stmt = db.prepare(`INSERT INTO products (name, price, image, category, description) VALUES (?, ?, ?, ?, ?)`);
    mantosSagrados.forEach(p => {
        const descricaoPadrao = "Qualidade Tailandesa 1:1 com tecido respirável, escudo bordado e riqueza de detalhes.";
        stmt.run(p.name, p.price, p.image, p.category, descricaoPadrao);
    });
    stmt.finalize();
    console.log(`⚽ Catálogo atualizado com Brasileirão e Internacionais!`);
});