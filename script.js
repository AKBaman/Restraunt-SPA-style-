 // --------------------
    // Data (mock content)
    // --------------------
    const CATEGORIES = ["All", "Starters", "Mains", "Desserts", "Drinks"];

    const MENU = [
      { id:1, name:"Burrata & Heirloom Tomato", price: "₹520", cat:"Starters", desc:"Creamy burrata, basil oil, balsamic pearls.", img:"https://www.daisybeet.com/wp-content/uploads/2022/07/Heirloom-Tomato-and-Burrata-Salad-5052.jpg", badge:"Chef's pick" },
      { id:2, name:"Truffle Mushroom Risotto", price: "₹780", cat:"Mains", desc:"Porcini, parmesan snow, white truffle oil.", img:"https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop" },
      { id:3, name:"Charcoal-fired Sea Bass", price: "₹940", cat:"Mains", desc:"Citrus beurre blanc, herbed quinoa.", img:"https://images.unsplash.com/photo-1519233991914-26a44330ccd7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { id:4, name:"Japanese Cheesecake", price: "₹360", cat:"Desserts", desc:"Cloud-soft, with yuzu glaze.", img:"https://plus.unsplash.com/premium_photo-1669261881636-70f0dcd427a3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { id:5, name:"Tiramisu Affogato", price: "₹420", cat:"Desserts", desc:"Mascarpone cream, espresso shot.", img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1200&auto=format&fit=crop" },
      { id:6, name:"Smoked Berry Fizz", price: "₹260", cat:"Drinks", desc:"Mixed berries, lapsang kick.", img:"https://images.squarespace-cdn.com/content/v1/58e2595c3e00be0ae51453aa/1497491867339-O43EN7RIXSB2IG2NM8OC/Smoked-Raspberry-Fizz-Vodka-Cocktail-Recipe5.jpg?format=2500w" },
      { id:7, name:"Classic Old Fashioned", price: "₹540", cat:"Drinks", desc:"House bitters, orange oils.", img:"https://imagesvc.meredithcorp.io/v3/mm/image?url=https%3A%2F%2Fstatic.onecms.io%2Fwp-content%2Fuploads%2Fsites%2F43%2F2022%2F01%2F19%2F162397-classic-old-fashioned-mfs85-1.jpg&q=60&c=sc&poi=auto&orient=true&h=512" },
      { id:8, name:"Roasted Pumpkin Soup", price: "₹420", cat:"Starters", desc:"Brown butter seeds, chilli crisp.", img:"https://cookieandkate.com/images/2014/11/creamy-vegan-pumpkin-soup-recipe-5.jpg" },
    ];

    const EVENTS = [
      { title:"Jazz & Gin Night", date:"2025-09-05", time:"8:00 PM", desc:"Live quartet, gin pairings, cozy vibes." },
      { title:"Chef's Table: Autumn Harvest", date:"2025-10-12", time:"7:30 PM", desc:"7-course tasting menu with wine pairing." },
      { title:"Diwali Sweet Soirée", date:"2025-10-25", time:"6:30 PM", desc:"Limited-edition mithai, live tabla lounge." },
    ];

    // --------------------
    // Utilities
    // --------------------
    const $ = (q, el=document) => el.querySelector(q);
    const $$ = (q, el=document) => [...el.querySelectorAll(q)];

    function formatMonthDay(dateStr){
      const d = new Date(dateStr + 'T00:00:00');
      return { m: d.toLocaleString(undefined,{month:'short'}), d: d.getDate() };
    }

    function save(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
    function load(key, fallback){ try{ return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch{ return fallback; } }

    // --------------------
    // Build UI
    // --------------------
    function buildCategories(){
      const bar = $('#categoryBar');
      bar.innerHTML = '';
      CATEGORIES.forEach(cat => {
        const b = document.createElement('button');
        b.textContent = cat; b.className = 'active';
        b.addEventListener('click', ()=>{
          $$('.segmented button').forEach(x=>x.classList.remove('active'));
          b.classList.add('active');
          renderMenu(cat, $('#searchInput').value.trim());
        });
        if(cat === 'All') b.classList.add('active'); else b.classList.remove('active');
        bar.appendChild(b);
      });
    }

    function cardHTML(item){
      return `<div class="card" role="article" aria-label="${item.name}">
        ${item.badge ? `<span class="pill">${item.badge}</span>`:''}
        <div class="media" style="background-image:url('${item.img}')"></div>
        <div class="body">
          <h3>${item.name}</h3>
          <div class="muted">${item.desc}</div>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:10px;">
            <span class="price">${item.price}</span>
            <button class="btn btn-secondary" aria-label="Add to favorites" data-fav="${item.id}">♡</button>
          </div>
        </div>
      </div>`;
    }

    function renderMenu(category='All', query=''){
      const grid = $('#menuGrid');
      const q = query.toLowerCase();
      const items = MENU.filter(m => (category==='All' || m.cat===category) && (m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)));
      grid.innerHTML = items.map(cardHTML).join('');
      // Favorite click
      $$('[data-fav]').forEach(btn=>{
        btn.onclick = () => {
          btn.textContent = btn.textContent.trim()==='♡' ? '♥' : '♡';
        };
      });
    }

    function buildEvents(){
      const wrap = $('#eventsList');
      wrap.innerHTML = EVENTS.map(ev => {
        const {m,d} = formatMonthDay(ev.date);
        return `<div class="event">
          <div class="datebox"><div class="m">${m}</div><div class="d">${d}</div></div>
          <div>
            <h3 style="margin:0 0 6px 0;">${ev.title}</h3>
            <div class="muted">${ev.time}</div>
            <div class="muted">${ev.desc}</div>
          </div>
        </div>`;
      }).join('');
    }

    // Reservations
    function populateTimes(){
      const sel = $('#time'); sel.innerHTML = '';
      const slots = [
        '11:30 AM','12:00 PM','12:30 PM','1:00 PM','1:30 PM','2:00 PM',
        '6:00 PM','6:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM'
      ];
      slots.forEach(s => { const o = document.createElement('option'); o.textContent=s; sel.appendChild(o); });
    }

    function setMinDate(){
      const d = new Date();
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth()+1).padStart(2,'0');
      const dd = String(d.getDate()).padStart(2,'0');
      $('#date').min = `${yyyy}-${mm}-${dd}`;
      $('#date').value = `${yyyy}-${mm}-${dd}`;
    }

    function bindReservationForm(){
      $('#reserveForm').addEventListener('submit', (e)=>{
        e.preventDefault();
        const data = {
          name: $('#name').value.trim(),
          phone: $('#phone').value.trim(),
          people: $('#people').value,
          date: $('#date').value,
          time: $('#time').value,
          occasion: $('#occasion').value.trim(),
          notes: $('#notes').value.trim(),
          createdAt: new Date().toISOString()
        };
        if(!data.name || !data.phone){ alert('Please fill your name and phone.'); return; }
        const bookings = load('bookings', []);
        bookings.push(data); save('bookings', bookings);
        const success = $('#successMsg'); success.style.display='block';
        setTimeout(()=> success.style.display='none', 3500);
        e.target.reset();
        setMinDate(); populateTimes();
      });

      $('#viewMyBookings').addEventListener('click', ()=>{
        const bookings = load('bookings', []);
        if(!bookings.length){ alert('No bookings yet.'); return; }
        const list = bookings.map(b=>`• ${b.date} ${b.time} · ${b.people} ppl · ${b.name}`).join('\n');
        alert('My Bookings\n\n' + list);
      })
    }

    // Tab navigation
    function switchView(view){
      $$('.view').forEach(v => v.classList.remove('active'));
      $(`#view-${view}`).classList.add('active');
      $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view===view));
      window.scrollTo({top:0, behavior:'smooth'});
    }

    function bindGlobal(){
      $$('.tab').forEach(t => t.addEventListener('click', ()=> switchView(t.dataset.view)));
      $('#reserveCta').addEventListener('click', ()=> switchView('reserve'));
      $('#searchInput').addEventListener('input', (e)=>{
        const active = $$('.segmented button.active')[0]?.textContent || 'All';
        renderMenu(active, e.target.value);
      });
    }

    // Open hours indicator (simple demo)
    function updateOpenHours(){
      const now = new Date();
      const hour = now.getHours();
      const open = (hour >= 11 && hour <= 23);
      $('#openHours').textContent = (open ? 'Open now' : 'Closed now') + ' · 11:00–23:00';
    }

    // Init
    buildCategories();
    renderMenu();
    buildEvents();
    populateTimes();
    setMinDate();
    bindReservationForm();
    bindGlobal();
    updateOpenHours();
    setInterval(updateOpenHours, 60*1000);