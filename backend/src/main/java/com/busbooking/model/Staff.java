package com.busbooking.model;

import java.util.Objects;
import com.busbooking.enums.UserRole;

public class Staff extends User {
    private String staffCode;

    public Staff() { }
    public Staff(String id, String fullName, String phone, String email, String username, String staffCode) { super(id, fullName, phone, email, username, UserRole.ADMIN); this.staffCode = staffCode; }
    public String getStaffCode() { return staffCode; }
    public void setStaffCode(String staffCode) { this.staffCode = staffCode; }
    @Override public String toString() { return "Staff{" + super.toString() + ", staffCode='" + staffCode + "'}"; }
    @Override public boolean equals(Object object) { if (this == object) return true; if (!(object instanceof Staff staff)) return false; return super.equals(object) && Objects.equals(staffCode, staff.staffCode); }
    @Override public int hashCode() { return Objects.hash(super.hashCode(), staffCode); }
}
