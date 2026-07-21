const labelMap={todayRevenue:'Doanh thu hôm nay',todayBookings:'Booking hôm nay',todayCancelledBookings:'Booking đã hủy',vipCustomers:'Khách hàng VIP',availableSeats:'Ghế còn trống',bookedSeats:'Ghế đã đặt'};
document.addEventListener('DOMContentLoaded',async()=>{
  if(!isAdmin()){ location.replace('login.html?redirect=dashboard.html'); return; }
  document.getElementById('dashboardDate').textContent=new Date().toLocaleDateString('vi-VN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
  try {
    const [dashboard,report]=await Promise.all([BusApi.getDashboard(),BusApi.getReport()]);
    document.getElementById('dashboardCards').innerHTML=Object.entries(labelMap).map(([key,label],index)=>`<article class="metric-card"><i class="fa-solid ${['fa-wallet','fa-ticket','fa-ban','fa-crown','fa-chair','fa-check'][index]}"></i><span>${label}</span><strong>${key.includes('Revenue')?formatCurrency(dashboard[key]):dashboard[key]}</strong></article>`).join('');
    const total=Math.max(1,dashboard.availableSeats+dashboard.bookedSeats);
    document.getElementById('seatChart').innerHTML=[['Ghế trống',dashboard.availableSeats,'#22c55e'],['Ghế đã đặt',dashboard.bookedSeats,'#2563eb']].map(([label,value,color])=>`<div class="bar-row"><span>${label}</span><div class="bar"><i style="width:${value/total*100}%;background:${color}"></i></div><b>${value}</b></div>`).join('');
    const display={totalRevenue:'Tổng doanh thu',totalTrips:'Tổng chuyến',totalCustomers:'Khách hàng',totalBookings:'Booking',cancelledBookings:'Đã hủy',paidTickets:'Vé đã thanh toán',vipTickets:'Vé VIP',remainingSeats:'Ghế còn lại'};
    document.getElementById('reportList').innerHTML=Object.entries(display).map(([key,label])=>`<div><span>${label}</span><strong>${key==='totalRevenue'?formatCurrency(report[key]):(report[key] ?? report.availableSeats)}</strong></div>`).join('');
  } catch(error) { showToast(error.message); if(error.message.includes('quản trị')) { clearSession('currentUser'); location.replace('login.html?redirect=dashboard.html'); } else document.getElementById('dashboardCards').innerHTML='<div class="empty-state">Không thể tải dashboard.</div>'; }
});
