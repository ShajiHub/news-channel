# Lesson 2: INSERT, UPDATE and DELETE

## Goal
Add, change and remove rows, and do it safely.

## Topics
- CRUD: **C**reate (`INSERT`), **R**ead (`SELECT`), **U**pdate (`UPDATE`), **D**elete (`DELETE`). Django's admin (module 6) is a CRUD screen for every table.
- `INSERT INTO contact_messages (first_name, last_name, email, subject, message) VALUES ('Priya', 'Nair', 'priya@example.com', 'Hi', 'Hello NB News');`
- Columns you leave out get their `DEFAULT` (for example `sent_at` gets the current time) or `NULL`
- `UPDATE stories SET views = views + 1 WHERE id = 2;`
- `DELETE FROM contact_messages WHERE id = 3;`
- **Always write the `WHERE` first.** `UPDATE` or `DELETE` without `WHERE` changes every row in the table. Run the same `WHERE` with `SELECT` first to see which rows it will touch.
- `NOT NULL` and other constraints: the database refuses a row that breaks the rules, like `required` in an HTML form (module 2) or `checkEmail` in `signup.js` (module 3)

## Class examples
- The `contact_messages` table in [`sql/nbnews.sql`](../../sql/nbnews.sql) has the same fields as the contact form in [`site/contact.html`](../../site/contact.html) (module 2, day 9).
- An apostrophe inside text is written twice: `'yesterday''s story'` (see the third contact message in the file).

## Practice
1. Insert a contact message from yourself. Then `SELECT` it back. What did `sent_at` get?
2. Try to insert a message without an email. What error do you get, and which part of the `CREATE TABLE` caused it?
3. A reader opened "Film festival opens downtown" five times. Add 5 to its `views`.
4. Change the category of story 6 to `Lifestyle`, then change it back.
5. Delete the message whose subject is `Correction`. Write the `SELECT` first.

## Build it into NB News
When a visitor sends the contact form, the server will run an `INSERT` like the one above. Write it for the message: first name Lee, last name Wong, email `lee@example.com`, subject `Weather`, message `Please add a 14-day forecast.` Then write the `UPDATE` that counts one more view each time a visitor clicks **Read more** on story 1.
