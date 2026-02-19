
async function test() {
    try {
        const res = await fetch('http://localhost:3000/api/train', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                weights: { m: 1, c: 1 },
                gradients: { m: 0.1, c: 0.1 },
                epoch: 1,
                loss: 0.5
            })
        });
        const data = await res.json();
        console.log('API Test Success:', data);
    } catch (e) {
        console.error('API Test Failed:', e);
        process.exit(1);
    }
}
test();
