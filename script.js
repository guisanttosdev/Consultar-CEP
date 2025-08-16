
const cep = document.getElementById('cep').value

const consultarCep = (cep) => {
    console.log('CHAMOU O API')
    const cep = document.getElementById('cep').value

    let uri = `https://cep.awesomeapi.com.br/json/${cep}`

    fetch(uri)
        .then(response => response.json())
        .then(json => {
            console.log(json)

            document.getElementById('Logradouro').value = json.cep.address
        })
}



/* function consultarCep() {

} */

