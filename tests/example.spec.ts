import { test, expect, Page } from '@playwright/test';
import { users } from '../app/lib/placeholder-data';
import path from 'path';

const user = users[0]; // Prendi il primo utente come esempio

const links = [
  { label: 'Home', url: 'http://localhost:3000/home' },
  { label: 'Notes', url: 'http://localhost:3000/notes' },
  { label: 'Map', url: 'http://localhost:3000/map' },
];

/*test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3000'); // apri la home
});

test('has title', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/StudyHub/);
});

test.describe('Banner navigation', () => {
  for (const link of links) {
    test(`navigates to ${link.label}`, async ({ page }) => {
      // Clicca sul link basandosi sul role
      await page.getByRole('link', { name: link.label }).click();

      // Controlla l'URL
      await expect(page).toHaveURL(link.url);

      // Torna alla home per il prossimo test
      await page.goto('http://localhost:3000');
    });
  }
});

links.shift(); // Rimuovi il primo elemento (Home)
links.push({ label: 'Profile', url: 'http://localhost:3000/profile' }); // Aggiungi profile alla fine

test.describe('Login confirmation', () => {
  for (const link of links) {
    test(`unauthenticated user clicking on ${link.label==='Profile' ? `${link.label}` : `${link.label} create`}, is redirected to login`, async ({ page }) => {
      // Vai alla pagina
      await page.goto(link.url);

      if(link.label==='Notes'){
        // Clicca sul link che richiede autorizzazione
        await page.getByRole('link', { name: 'Crea nota'}).click();
      }else if(link.label==='Map'){
        const createButton = page.locator('#crea a'); // l' <a> dentro il bottone
        await createButton.click();
      }

      // Aspetta che la URL contenga /login e un callbackUrl
      await expect(page).toHaveURL(/\/login\?callbackUrl=/);

    });
  }
});

test('Login form submission and profile email check', async ({ page }) => {
  
  await login(page);

  await page.goto('http://localhost:3000/profile');

  // Controlla che l'email dell'utente sia visibile
  await expect(page.locator('#email')).toHaveText(user.email);

});

test('create new note', async ({ page }) => {

  await login(page);

  // Vai alla pagina del form
  await page.goto('http://localhost:3000/notes');

  // Clicca sul bottone per creare una nuova nota
  await page.getByRole('link', { name: 'Crea nota'}).click();

  // Aspetta che la URL contenga /notes/create
  await expect(page).toHaveURL('http://localhost:3000/notes/create');

  // Inserisci il titolo
  await page.locator('#title').fill('Test Playwright Nota');

  // Inserisci il corso
  await page.locator('#subject').fill('Matematica');

  // Inserisci la descrizione
  await page.locator('#description').fill('Questa è una nota di test generata da Playwright.');

  await expect(page.locator('#title')).toHaveValue('Test Playwright Nota');
    // Carica un file (assicurati che test.pdf esista nella cartella /tests/files/)
    const filePath = path.resolve(__dirname, 'files/test.pdf');

  await page.setInputFiles('input[name="file"]', filePath);
  await Promise.all([
    page.waitForNavigation(),
    page.click('button[type="submit"]'),
  ]);

  // Verifica che la nota sia stata creata
  await page.goto('http://localhost:3000/notes');

  await expect(page.locator('table').first()).toContainText('Test Playwright Nota');

});*/

test('Create and verify new studyroom', async ({ page }) => {

  await login(page);

  // Apri la pagina con la sidebar
  await page.goto('http://localhost:3000/map'); // URL che contiene la sidebar

  // Clicca sul bottone "crea" nella sidebar
  await page.locator('#crea a').click();

  // Aspetta che la pagina di creazione si apra
  await expect(page).toHaveURL(/\/studyrooms\/create/);

  // Compila il form
  const title = 'Aula Test Playwright';
  const location = 'Primo piano vicino al caffè';
  const description = 'Test di creazione con Playwright';
  
  await page.locator('#name').fill(title);
  await page.locator('#description').fill(description);
  await page.locator('#location').fill(location);

  // Simula click sulla mappa
  const map = page.locator('.leaflet-container');
  const box = await map.boundingBox();
  if (box) {
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  }

  // Carica un file immagine
  const filePath = path.resolve(__dirname, 'files/test.jpg');
  await page.setInputFiles('input[name="img"]', filePath);

  // Invia il form
  await Promise.all([
    page.waitForNavigation(), // se il form fa redirect
    page.click('button:has-text("Crea aula studio")'),
  ]);

  // Torna alla pagina con la sidebar
  await page.goto('http://localhost:3000/map');
  await expect(page).toHaveURL('http://localhost:3000/map');

  // Apri la sidebar se necessario
  const openButton = page.locator('button:has-text("›")'); // bottone per aprire sidebar se chiusa
  if (await openButton.isVisible()) {
    await openButton.click();
  }

  // Verifica che il nuovo elemento sia visibile nella lista
  const newStudyroom = page.locator(`text=${title}`);
  await expect(newStudyroom).toBeVisible();
});

async function login(page: Page) {
  await page.goto('http://localhost:3000/login');
  await expect(page).toHaveURL('http://localhost:3000/login');

  // Compila il form di login
  await page.getByLabel('Email').fill(user.email);
  await page.getByLabel('Password').fill(user.password);

  await page.getByRole('button', { name: 'Log in' }).click();

  await expect(page).toHaveURL('http://localhost:3000/home', { timeout: 10000 });
}

