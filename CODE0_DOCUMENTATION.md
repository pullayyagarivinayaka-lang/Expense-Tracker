# Code0 AI Development Documentation: Expense Tracker

**Stack:** MongoDB (Atlas) · Express.js · React (Vite) · Node.js
**AI tool:** Code0 VS Code extension
**Repository:** https://github.com/pullayyagarivinayaka-lang/Expense-Tracker

> HOW TO FINISH THIS FILE (delete this box before submitting)
> 1. Install Code0 and do each task below in VS Code, using the prompt shown (edit it if you like).
> 2. Replace every `<<...>>` with what actually happened. Be specific: file names, commands, results.
> 3. If a task didn't work or you did something different, write that instead. Honest notes score better than a perfect story.
> 4. Do 3 to 5 tasks. Delete any task you didn't do, and renumber.

## 1. Approach

I used Code0 as an assistant and treated its output as a draft. Nothing was kept until I had read it, run the test suite (`npm test` in `server`), and checked the behaviour in the browser or in MongoDB Atlas.

## 2. Development activities with Code0

### Task 1: Understanding the request flow
- **Prompt:** "Explain how a POST /api/expenses request flows through the routes, controller, Mongoose model and the error handler in this project."
- **How Code0 helped:** <<1-2 sentences on its explanation>>
- **What I verified myself:** I traced the flow in `server/src/routes/expenses.js`, `controllers/expenseController.js`, `models/Expense.js` and `app.js`. <<anything it missed or got wrong, or "its explanation matched the code">>
- **Outcome:** I can explain why `/summary` is declared before `/:id`, and how validation errors become HTTP 400 responses.

### Task 2: Adding an optional `notes` field
- **Prompt:** "Add an optional `notes` string (max 200 characters) to the Expense schema, the create and update controller functions, and the React form and list."
- **How Code0 helped:** <<which files it changed>>
- **What I verified myself:** I added an expense with notes in the UI, confirmed the field appears in Atlas Data Explorer, and sent a 201-character note to the API to confirm it returns HTTP 400. <<results>>
- **Outcome:** <<what you kept, and what you fixed or changed by hand>>

### Task 3: Writing an additional test
- **Prompt:** "Add a Jest/Supertest test that rejects a title longer than 100 characters."
- **How Code0 helped:** <<describe the test it wrote>>
- **What I verified myself:** I ran `npm test` and it passed. Then I temporarily removed `maxlength` from the schema and confirmed the new test failed, so it tests real behaviour. <<confirm this is what happened>>
- **Outcome:** <<N>> tests passing (the project started with 6).

### Task 4: Reviewing error handling
- **Prompt:** "Review the error handling in app.js and the controllers. What cases are missed?"
- **How Code0 helped:** <<list its suggestions>>
- **What I verified myself:** I sent a request for each case (malformed JSON, invalid id, missing fields) and checked the status code. <<which suggestions I accepted or rejected, and why>>
- **Outcome:** <<what changed in the code, or "no change needed because ...">>

### Task 5: Reviewing the controller refactor
- **Prompt:** "I moved route logic into controllers/expenseController.js. Review this structure and point out problems."
- **How Code0 helped:** <<its feedback>>
- **What I verified myself:** `npm test` passed before and after the refactor, so behaviour was unchanged.
- **Outcome:** Routes map URLs only, controllers hold logic, and the model owns validation.

## 3. My own work (independent of Code0)

- Chose the project idea and defined the features and workflow.
- Created the MongoDB Atlas cluster, database user and network access, and connected the app through `MONGO_URI` in a git-ignored `.env` file.
- Set up the Node.js environment and fixed local configuration problems (PATH, PowerShell script policy, Atlas `bad auth` error).
- Ran the API test suite on my machine: 6 of 6 tests passed.
- Tested add, edit, delete, filter and summary in the browser, and confirmed the data in Atlas.
- Structured the repository and fixed the GitHub upload so the `client/` and `server/` folders are preserved.

## 4. Limitations

- No authentication; all expenses are shared.
- No pagination for large datasets.
- Single currency (INR).
- Requires a configured MongoDB database (`MONGO_URI`).
- <<one mistake or weak point of Code0's output that you noticed>>
