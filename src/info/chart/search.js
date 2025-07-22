import fetch from 'node-fetch';

const address = process.argv[2];

async function fetchGraphQLData(query) {
  const response = await fetch('https://api-scanner.defiyield.app/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
}

const search_query = `
  query {
    search(query: "${address}") {
      type
      results {
        id
        address
        network
        name
        logo
        category
        score
        createdAt
        liquidity
        category
        whitelisted
      }
    }
  }
`;


(async () => {
  try {
    const contract = await fetchGraphQLData(search_query);
    let returnValue
    returnValue = {
      contract: contract.data.search,
    };
    console.log(JSON.stringify(returnValue, null, 2));

  } catch (error) {
    console.error('Error fetching contract data:', error);
  }
})();