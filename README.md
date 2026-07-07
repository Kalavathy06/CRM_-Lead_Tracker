Lead Tracker CRM

What this app does

- View all leads in a clean dashboard
- Filter leads by sales stage
- Add new leads 
- Edit or delete existing leads
- Update stage inline from the list view
- Keep data in the browser with local storage, so no backend setup is required
- Use seeded demo data so you can test the app immediately

Tech stack

- React
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React

Packages to install

The project already includes the required dependencies in package.json. To install everything, run:

npm install


Run locally

Start the development server:


npm run dev


Then open the local URL shown in the terminal, usually http://localhost:5173.


Notes

- Data is stored in your browser using local storage.
- If no saved leads are found, the app loads the built-in sample leads automatically.

Enhancements Made:

I replaced text inputs with dropdowns for Stage, Service, Owner, Lead Source, and Priority to reduce user mistakes and make data entry faster.
I improved the Add Lead form by keeping only important fields required and organizing the form into Required and Optional sections for a better user experience.
I added sample data so the application can be tested immediately without creating leads manually.
I added Lead Source, Deal Value, and Priority fields to capture more detailed lead information.
I created a custom Delete Confirmation popup instead of the browser's default alert and added Esc key support for quicker navigation.
I used React Router's useParams to load the selected lead and return users to the same dashboard/grid view after editing.
I added a searchable City dropdown.