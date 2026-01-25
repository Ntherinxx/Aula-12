
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//ex01

const input = document.getElementById('numero1')
const button = document.querySelector('.btn')
const resultado = document.getElementById('resultadoTabuada')

button.addEventListener('click', function() {
    resultado.innerHTML = ''
    let numero = parseInt(input.value)
    if (isNaN(numero)) {
        resultado.innerHTML = 'Por favor, insira um número válido.'
        return
    }
    for (let i = 0; i <= 10; i++) {
        resultado.innerHTML += `${numero} x ${i} = ${numero * i}<br>`
    }

})
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//ex02



const resultado1 = document.getElementById('resultado1')

document.getElementById('mostrar').addEventListener('click', function() {
    const numero2 = parseInt(document.getElementById('numero2').value)
    resultado1.innerHTML = ''
    if (isNaN(numero2) || numero2 <= 0) {
        resultado1.innerHTML = 'Por favor, insira um número inteiro positivo.'
        return 
    }
    for (let i = 1; i <= numero2; i++) {
        const p = document.createElement('p')
        p.textContent = i
        resultado1.appendChild(p)
    }
})


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//ex03



const resultadoTabuada = document.getElementById('resultado3')

document.getElementById('mostrar3').addEventListener('click', function() {
    const numero3 = parseInt(document.getElementById('numero3').value)
    resultado3.innerHTML = ''
    if (isNaN(numero3) || numero3 <= 0) {
        resultado3.innerHTML = 'Por favor, insira um número inteiro.'
        return
    }
    let i = 0
    while (i <= numero3) {
        if (i %2==0) {
            const p = document.createElement('p')
            p.textContent = i
            resultado3.appendChild(p)
        }
        
        i++
    }
})

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//ex04


