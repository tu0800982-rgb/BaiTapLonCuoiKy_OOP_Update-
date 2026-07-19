const formatCurrency = value => new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND',maximumFractionDigits:0}).format(value || 0);
const formatDate = value => value ? new Intl.DateTimeFormat('vi-VN',{dateStyle:'medium'}).format(new Date(`${value}T00:00:00`)) : '—';
const showToast = (message, type = 'error') => { const previous = document.querySelector('.toast'); if (previous) previous.remove(); const toast = document.createElement('div'); toast.className = `toast ${type}`; toast.textContent = message; document.body.append(toast); setTimeout(() => toast.remove(), 4200); };
const getSession = key => JSON.parse(sessionStorage.getItem(key) || 'null');
const setSession = (key, value) => sessionStorage.setItem(key, JSON.stringify(value));
const loadComponent = async (id, file) => { const host = document.getElementById(id); if (!host) return; try { host.innerHTML = await (await fetch(`components/${file}`)).text(); } catch { host.innerHTML = ''; } };
document.addEventListener('DOMContentLoaded', async () => { await Promise.all([loadComponent('navbar','navbar.html'),loadComponent('footer','footer.html')]); document.querySelector('.menu-toggle')?.addEventListener('click', () => document.querySelector('.site-nav')?.classList.toggle('open')); });
