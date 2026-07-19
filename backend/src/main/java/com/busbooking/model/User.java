package com.busbooking.model;

import java.util.Objects;

public class User extends Person {
    private String username;

    public User() { }
    public User(String id, String fullName, String phone, String email, String username) { super(id, fullName, phone, email); this.username = username; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    @Override public String toString() { return "User{" + super.toString() + ", username='" + username + "'}"; }
    @Override public boolean equals(Object object) { if (this == object) return true; if (!(object instanceof User user)) return false; return super.equals(object) && Objects.equals(username, user.username); }
    @Override public int hashCode() { return Objects.hash(super.hashCode(), username); }
}
