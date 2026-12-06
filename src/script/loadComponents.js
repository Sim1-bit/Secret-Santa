async function loadAllComponents() {
  switch(page){
    case "secret-santa":
      await loadComponent("enter-pearson-spot", path + "components/forms/" + folder + "/enter-pearson.html");
      await loadComponent("pearson-list-spot", path + "components/forms/" + folder + "/pearson-list.html");
      await loadComponent("table-secret-santa-spot", path + "components/forms/" + folder + "/table-secret-santa.html");
    break;
  }

  await writeContents();
}

async function loadComponent(id, file) {
  const res = await fetch(file);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

async function loadTemplate(file, data) {
    const res = await fetch(file);

    let html = await res.text();

    for (const key in data) {
        html = html.replaceAll(`{{${key}}}`, data[key]);
    }

    return html;
}

loadAllComponents();