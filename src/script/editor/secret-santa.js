var pearsonList = [];
var giverToReceiver = {};

async function addPerson() {
    const nameInput = document.getElementById("pearson-name").value;
    const effect_data = {
        i : pearsonList.length - 1,
        name : nameInput
    };
    if(nameInput === ""){
        alert("Please enter a name.");
        return;
    }
    if(nameInput.includes(" ")){
        alert("Please enter a name without spaces.");
        return;
    }
    if(pearsonList.includes(nameInput)){
        alert("This person is already in the list.");
        return;
    }

    pearsonList.push(nameInput);

    const path = `../src/components/templates/secret-santa/pearson-item.html`;
    const html = await loadTemplate(path, effect_data);

    document.getElementById("pearson-list").innerHTML += html;
}


async function generateSecretSanta(giver, remainingPeople) {
    if(remainingPeople === undefined){
        remainingPeople = [...pearsonList];
        giver = remainingPeople[Math.floor(Math.random() * remainingPeople.length)];
    }

    do
    {
        receiver = remainingPeople[Math.floor(Math.random() * remainingPeople.length)];
    }
    while(giver == receiver);

    giverToReceiver[giver] = receiver;

    remainingPeople.splice(remainingPeople.indexOf(receiver), 1);

    if(await checkLoop(receiver, remainingPeople)){
        giverToReceiver = {};
        await generateSecretSanta();
        // await displaySecretSanta();
        await generateGiverSelect();
        // console.log(giverToReceiver);
        return;
    }
    
    if(remainingPeople.length > 0){
        await generateSecretSanta(receiver, remainingPeople);
    }
}

async function generateGiverSelect() {
    await loadComponent("show-receiver-spot", path + "components/forms/" + folder + "/show-receiver.html");
    var html = document.getElementById("giver-select").innerHTML;
    for(const giver of pearsonList){
        const effect_data = {
            giver : giver
        };
        const path = `../src/components/templates/secret-santa/giver-select-item.html`;
        html += await loadTemplate(path, effect_data);
    }
    document.getElementById("giver-select").innerHTML = html;
    await loadData();
}

async function checkLoop(receiver, remainingPeople) {
    const aux = giverToReceiver[receiver];
    if(aux !== undefined && remainingPeople.length > 0){
        return true;
    }
    return false;
}

async function displaySecretSanta() {
    if(document.getElementById("table-secret-santa") === null){
        return;
    }
    var i = 0;
    var html = "";
    for(const giver in giverToReceiver){
        const receiver = giverToReceiver[giver];
        const effect_data = {
            i : i,
            giver : giver,
            receiver : receiver
        };

        const path = `../src/components/templates/secret-santa/table-row-secret-santa.html`;
        html += await loadTemplate(path, effect_data);
        i++;
    }
    document.getElementById("table-secret-santa").innerHTML = html;
}

async function showReceiver() {
    var value = document.getElementById("giver-select").value;

    if(value == ""){
        document.getElementById("receiver-display").innerHTML = "";
        return;
    }
    document.getElementById("receiver-display").innerHTML = `<span class="show-receiver-description" data-i18n="secret-santa.show-receiver.description"></span> : ${giverToReceiver[value]}`;
    await loadData();
}