function lookupWord(str_template) {
  const form = document.getElementById("lookup-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(event.target);
    const word = data.get("word");

    const options = {
      method: 'GET',
    };

    document.getElementById('results').innerHTML = `<p>Searching for <em>${word}'</em>...</p>`;

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`, options)
        .then(response => response.json())
        .then(data => {
          data = {
            dictionary: data,
            word: data[0].word,
            phonetic: data[0].phonetic,
            antonyms: data[0].meanings[0].antonyms,
            sysnonyms: data[0].meanings[0].sysnonyms
          };
          console.log(data.dictionary)
          const template = document.getElementById(str_template).innerText;
          const compiledFunction = Handlebars.compile(template);
          document.getElementById('results').innerHTML = compiledFunction(data);
        });
  });;
}




window.addEventListener('load', () => {
  const app = $('#app');

  const defaultTemplate = Handlebars.compile($('#default-template').html());
  const dictionaryTemplate = Handlebars.compile($('#dictionary-template').html());

  const router = new Router({
    mode:'hash',
    root:'index.html',
    page404: (path) => {
      const html = defaultTemplate();
      app.html(html);
    }
  });

  router.add('/dictionary', async () => {
    html = dictionaryTemplate();
    app.html(html);
    lookupWord("results-template");
  });

  router.add('/antonym', async () => {
    html = dictionaryTemplate();
    app.html(html);
    lookupWord("resultsForAntonym-template");
  });

  router.add('/synonym', async () => {
    html = dictionaryTemplate();
    app.html(html);
    lookupWord("resultsForSynonym-template");
  });

  router.addUriListener();

  $('a').on('click', (event) => {
    event.preventDefault();
    const target = $(event.target);
    const href = target.attr('href');
    const path = href.substring(href.lastIndexOf('/'));
    router.navigateTo(path);
  });

  router.navigateTo('/');
});
