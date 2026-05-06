import qr from "qrcode-terminal";
import chalk from "chalk";

async function handle (err,result){
    if(err){
        console.log("erro na application");
        return;
    }

    const issmall = result.type == 2;
    qr.generate(result.link, (qrcode) => {
                        //^--- lembrando que se fosse outro nome do prompt-qrcode.js Ex: beyonce você colocaria esse nome aí
        console.log(chalk.green("QR Code gerado com sucesso:\n"))
        console.log(qrcode);
    })
                    
}
export default handle;