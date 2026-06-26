const { getServices } = require('./actions/website');

async function test() {
  console.log('Testing getServices...');
  try {
    const services = await getServices();
    console.log('Services:', JSON.stringify(services, null, 2));
    console.log('Count:', services.length);
  } catch (err) {
    console.error('Error:', err);
  }
}

test();
