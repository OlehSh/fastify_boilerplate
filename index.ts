import app from './app.ts';
import './router.ts';
const PORT = Number(process.env.APP_PORT) || 4000;


app.listen({ port: PORT }, (err, address) => {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening at ${address}`)
})