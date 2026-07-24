document.addEventListener('DOMContentLoaded', () => {
    const user = currentUser();
    if (!user) {
        location.href = 'login.html?redirect=profile.html';
        return;
    }

    const roleLabel = user.role === 'ADMIN' ? 'Quản trị viên' : 'Khách hàng';
    const fullName = user.fullName || 'Chưa cập nhật';
    const initial = fullName.trim().charAt(0).toUpperCase() || 'U';
    document.getElementById('profileAvatar').textContent = initial;
    document.getElementById('profileTitle').textContent = fullName;
    document.getElementById('profileRole').textContent = roleLabel;
    document.getElementById('profileName').textContent = fullName;
    document.getElementById('profilePhone').textContent = user.phone || 'Chưa cập nhật';
    document.getElementById('profileEmail').textContent = user.email || 'Chưa cập nhật';
    document.getElementById('profileAccountType').textContent = roleLabel;
    document.getElementById('backButton').addEventListener('click', () => {
        if (history.length > 1) history.back();
        else location.href = 'index.html';
    });
});
