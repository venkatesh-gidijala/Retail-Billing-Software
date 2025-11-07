package com.v59.jsp.RetailBilling.io;

import java.sql.Date;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
public class RazorpayorderResponse {

	private String id;
	private String entity;
	private String amount;
	private String currency;
	private String status;
	private String created_at;
	private String receipt;
}
