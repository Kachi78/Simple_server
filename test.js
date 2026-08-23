console.log("test 1");
setTimeout(() => {
  console.log("test 2");
}, 2000);

setInterval(() => {
  console.log("test 3");
}, 2000);

setImmediate(() => {
  console.log("test 4");
});


const asynHandler = fn => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

app.get('/data', asynHandler(async (req, res) => {
    const data = await fetchDataFromDatabase();
    res.json(data);
}));

app.use((err, req, res, next) => {
    res.status(404).json({
        error: `Route ${req.method} ${req.url} not found`
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    const status = err.status || 500;
    res.status(status).json({
        error: 'Internal Server Error'
    });
});
