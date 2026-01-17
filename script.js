// let userpass = prompt('d')

// if (userpass=='123') {
// let a = document.createElement('li')
// a.innerHTML='пароль туура'
// document.body.append(a)

// } else {
//   let t = document.createElement('li')
//   t.innerHTML='пароль туура эмес'
// document.body.append(t)

// }
let soung = new Audio('2.mp3')
let soung2 = new Audio('1.mp3')

function checkPassword() {
    let userpass = document.getElementById('passwordInput').value
    let resultDiv = document.getElementById('result')
    
    if (userpass === '123' || userpass === '12345' || userpass === '20120214') {
        resultDiv.innerHTML = `
            <div class="result success">
                <h2>✓ Туура!</h2>
                <p>Пароль туура деп билдиредиз</p>
            </div>
        `
        soung.play()
    } else {
        resultDiv.innerHTML = `
            <div class="result error">
                <h2>✗ Туура эмес!</h2>
                <p>Пароль туура эмес, кайра аракет кылыңыз</p>
            </div>
        `
        soung2.play()
    }
}

window.addEventListener('load', function() {
    document.getElementById('app').innerHTML = `
        <div class="container">
            <div class="card">
                <h1>Пароль Проверка</h1>
                <div class="form-group">
                    <input 
                        type="password" 
                        id="passwordInput" 
                        placeholder="Пароль киргизиңиз"
                        onkeypress="if(event.key === 'Enter') checkPassword()"
                    />
                </div>
                <button onclick="checkPassword()">Текшеру</button>
                <div id="result"></div>
            </div>
        </div>
    `
})