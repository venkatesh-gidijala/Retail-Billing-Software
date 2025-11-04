package com.v59.jsp.RetailBilling.Entitys;


import java.sql.Timestamp;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name="CategoryEntity")
public class CategoryEntity {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	
	@Column(unique = true)
	private String categoryId;
	
	private String imageUrl;
	
	@Column(unique =  true)
	private String name;
	
	private String description;
	
	private String bgColor;
	
	@CreationTimestamp
	@Column(updatable = false)
	private Timestamp createdATimestamp;
	
	@UpdateTimestamp
	private Timestamp updatedATimestamp;

}
