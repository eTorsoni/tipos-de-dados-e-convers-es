let values = [0, 1, "", "Hello", null, undefined, {}, []];

values.forEach(value => {
    console.log(`Valor: ${JSON.stringify(value)}, Booleano: ${Boolean(value)}`);
});

