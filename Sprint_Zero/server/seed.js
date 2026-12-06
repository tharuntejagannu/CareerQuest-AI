// Seeds two demo users and their applications. Safe to run more than once:
// users are created only if missing; their applications are deleted and reinserted.
const { requireEnv } = require('./lib/env');
requireEnv(['SUPABASE_URL', 'SUPABASE_SECRET_KEY', 'DATABASE_URL']);

const { migrate } = require('./migrate');
const { adminClient } = require('./lib/supabase');

const PASSWORD = 'demo1234';

// [company, role, job_link, stage, daysAgo created, daysAgo last moved]
const KIRAN = [
  ['Razorpay', 'Backend Engineering Intern', 'https://razorpay.com/jobs/backend-intern', 'interview', 28, 3],
  ['Swiggy', 'SDE 1 - Frontend', 'https://careers.swiggy.com/sde-1-frontend', 'screening', 26, 10],
  ['Zoho', 'Member Technical Staff', null, 'applied', 25, 25],
  ['Freshworks', 'Graduate Engineer Trainee', 'https://careers.freshworks.com/graduate-engineer-trainee', 'offer', 24, 2],
  ['Atlassian', 'Associate Product Manager', 'https://www.atlassian.com/company/careers/apm', 'rejected', 22, 12],
  ['Zerodha', 'Software Developer Intern', null, 'interview', 20, 5],
  ['CRED', 'Frontend Engineer Intern', 'https://careers.cred.club/frontend-intern', 'wishlist', 18, 18],
  ['Meesho', 'Data Analyst - Fresher', null, 'rejected', 16, 6],
  ['PhonePe', 'SDE Intern', 'https://www.phonepe.com/careers/sde-intern', 'screening', 14, 4],
  ['Postman', 'Developer Relations Intern', 'https://www.postman.com/company/careers/devrel-intern', 'applied', 11, 11],
  ['BrowserStack', 'Associate Software Engineer', null, 'interview', 9, 1],
  ['Groww', 'Product Analyst', 'https://groww.in/careers/product-analyst', 'applied', 7, 7],
  ['Juspay', 'Software Engineer - New Grad', 'https://juspay.in/careers/new-grad', 'screening', 5, 2],
  ['Swiggy', 'Associate Product Manager', null, 'wishlist', 3, 3],
  ['Razorpay', 'Graduate Engineer Trainee', 'https://razorpay.com/jobs/get', 'applied', 1, 1],
];

const ARJUN = [
  ['Flipkart', 'SDE 1', 'https://www.flipkartcareers.com/sde-1', 'interview', 15, 2],
  ['Paytm', 'Backend Developer Intern', null, 'applied', 12, 12],
  ['Infosys', 'Systems Engineer', 'https://www.infosys.com/careers/systems-engineer', 'offer', 10, 1],
  ['Chargebee', 'Associate Product Manager', null, 'wishlist', 6, 6],
  ['Dunzo', 'Operations Analyst', null, 'rejected', 4, 2],
];

const daysAgo = (d) => new Date(Date.now() - d * 24 * 60 * 60 * 1000).toISOString();

async function findOrCreateUser(admin, email) {
  for (let page = 1; ; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw error;
    const found = data.users.find((u) => (u.email || '').toLowerCase() === email);
    if (found) return { id: found.id, created: false };
    if (data.users.length < 1000) break;
  }
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password: PASSWORD,
    email_confirm: true,
  });
  if (error) throw error;
  return { id: data.user.id, created: true };
}

async function seedUser(admin, email, rows) {
  const user = await findOrCreateUser(admin, email);
  const del = await admin.from('applications').delete().eq('user_id', user.id);
  if (del.error) throw del.error;

  const records = rows.map(([company, role, job_link, stage, created, moved]) => ({
    user_id: user.id,
    company,
    role,
    job_link,
    stage,
    created_at: daysAgo(created),
    updated_at: daysAgo(moved),
  }));
  const ins = await admin.from('applications').insert(records);
  if (ins.error) throw ins.error;

  console.log(`${user.created ? 'Created' : 'Found'} ${email}; inserted ${records.length} applications.`);
}

async function main() {
  await migrate();
  // Give the Supabase REST layer a moment to see a freshly created table.
  await new Promise((r) => setTimeout(r, 1500));

  const admin = adminClient();
  await seedUser(admin, 'kiran@demo.app', KIRAN);
  await seedUser(admin, 'arjun@demo.app', ARJUN);

  console.log('\nSeed complete. Demo logins:');
  console.log(`  kiran@demo.app / ${PASSWORD}  (15 applications)`);
  console.log(`  arjun@demo.app / ${PASSWORD}  (5 applications)`);
}

main().catch((err) => {
  console.error('Seed failed:', err.message || err);
  process.exit(1);
});
