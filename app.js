const button = document.getElementById('fetch-user');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');
const userImg = document.getElementById('user-img');

console.log('Js linked successfully');

async function handleButtonClick() {
    const response = await fetch('https://randomuser.me/api/');
    const data = await response.json();
    const user = data.results[0];
    userName.textContent = `${user.name.first} ${user.name.last}`;
    userEmail.textContent = user.email;
    userImg.src = user.picture.large;
}
button.addEventListener('click', handleButtonClick);
