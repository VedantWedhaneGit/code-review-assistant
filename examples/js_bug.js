function getData() {
    let data;
    fetch('https://api.example.com/data')
        .then(response => response.json())
        .then(json => data = json);
    return data;
}
