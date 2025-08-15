const API_URL = 'http://localhost:5000/api/items';

document.getElementById('item-form').addEventListener('submit', async(e) => {
    e.preventDefault();
    const item = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        type: document.getElementById('type').value,
        itemType: document.getElementById('itemType').value,
        contact: document.getElementById('contact').value,
    };
    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
    });
    e.target.reset();
    loadItems();
});

document.getElementById('filter-btn').addEventListener('click', loadItems);

async function loadItems() {
    const params = new URLSearchParams();
    const type = document.getElementById('filter-type').value;
    const itemType = document.getElementById('filter-itemType').value;
    const startDate = document.getElementById('filter-startDate').value;
    const endDate = document.getElementById('filter-endDate').value;
    if (type) params.append('type', type);
    if (itemType) params.append('itemType', itemType);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const res = await fetch(`${API_URL}?${params.toString()}`);
    const items = await res.json();
    const list = document.getElementById('items-list');
    list.innerHTML = '';
    items.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `
      <strong>${item.title}</strong> (${item.type})<br>
      <em>${item.itemType}</em><br>
      ${item.description}<br>
      <small>Date: ${new Date(item.date).toLocaleDateString()}</small><br>
      ${item.contact ? `<small>Contact: ${item.contact}</small>` : ''}
    `;
    list.appendChild(li);
  });
}

// Initial load
loadItems();