const url = "https://openlibrary.org/search.json?q=python&limit=5&fields=key,title,author_name,language, edition_count";
const headers = new Headers({
    "User-Agent": "MyAppName/1.0 (gasr051010@gs.utm.mx)"
});

const options = {
    method: 'GET',
    headers: headers
};

fetch(url, options)
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));


export interface Book {
    key: string;
    title: string;
    author_name?: string[];
    language?: string[];
    edition_count?: number;
}