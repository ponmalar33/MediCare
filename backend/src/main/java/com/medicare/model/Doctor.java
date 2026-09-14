package com.medicare.model;

import jakarta.persistence.*;

@Entity
@Table(name = "doctors")
public class Doctor {

    @Id
    private String id;

    @Column(nullable = false)
    private String name;

    private String title;
    private String specialty;
    private String specialtyId;
    private Integer experience;
    private Double rating;
    private Integer reviewCount;
    private Integer fee;

    @Column(nullable = false)
    private String mode; // "ONLINE" or "OFFLINE" (Strict Business Rule)

    private String status; // "active" or "inactive"
    private String avatar;

    @Column(length = 1000)
    private String about;

    private String hospital;
    private String clinicAddress;
    private String roomNo;
    private String phone;
    private String nextSlot;

    public Doctor() {}

    public Doctor(String id, String name, String title, String specialty, String specialtyId, 
                  Integer experience, Double rating, Integer reviewCount, Integer fee, 
                  String mode, String status, String avatar, String about, String hospital, String clinicAddress) {
        this.id = id;
        this.name = name;
        this.title = title;
        this.specialty = specialty;
        this.specialtyId = specialtyId;
        this.experience = experience;
        this.rating = rating;
        this.reviewCount = reviewCount;
        this.fee = fee;
        this.mode = mode;
        this.status = status;
        this.avatar = avatar;
        this.about = about;
        this.hospital = hospital;
        this.clinicAddress = clinicAddress;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getSpecialty() { return specialty; }
    public void setSpecialty(String specialty) { this.specialty = specialty; }

    public String getSpecialtyId() { return specialtyId; }
    public void setSpecialtyId(String specialtyId) { this.specialtyId = specialtyId; }

    public Integer getExperience() { return experience; }
    public void setExperience(Integer experience) { this.experience = experience; }

    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }

    public Integer getReviewCount() { return reviewCount; }
    public void setReviewCount(Integer reviewCount) { this.reviewCount = reviewCount; }

    public Integer getFee() { return fee; }
    public void setFee(Integer fee) { this.fee = fee; }

    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }

    public String getAbout() { return about; }
    public void setAbout(String about) { this.about = about; }

    public String getHospital() { return hospital; }
    public void setHospital(String hospital) { this.hospital = hospital; }

    public String getClinicAddress() { return clinicAddress; }
    public void setClinicAddress(String clinicAddress) { this.clinicAddress = clinicAddress; }

    public String getRoomNo() { return roomNo; }
    public void setRoomNo(String roomNo) { this.roomNo = roomNo; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getNextSlot() { return nextSlot; }
    public void setNextSlot(String nextSlot) { this.nextSlot = nextSlot; }
}
