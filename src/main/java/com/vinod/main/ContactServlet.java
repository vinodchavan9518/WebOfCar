package com.vinod.main;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ContactServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        // ── CORS HEADERS ──
        response.setHeader("Access-Control-Allow-Origin",  "*");
        response.setHeader("Access-Control-Allow-Methods", "POST,GET,OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        PrintWriter out = response.getWriter();

        // ── GET PARAMETERS ──
        String name    = request.getParameter("name");
        String phone   = request.getParameter("phone");
        String email   = request.getParameter("email");
        String subject = request.getParameter("subject");
        String message = request.getParameter("message");

        // ── PRINT TO TOMCAT CONSOLE FOR DEBUGGING ──
        System.out.println("=== CONTACT SERVLET CALLED ===");
        System.out.println("Name:    " + name);
        System.out.println("Email:   " + email);
        System.out.println("Subject: " + subject);
        System.out.println("Message: " + message);

        // ── VALIDATE ──
        if (name    == null || name.trim().isEmpty() ||
            email   == null || email.trim().isEmpty() ||
            subject == null || subject.trim().isEmpty() ||
            message == null || message.trim().isEmpty()) {

            out.print("{\"status\":\"error\"," +
                      "\"message\":\"All fields are required\"}");
            return;
        }

        // ── SAVE TO DATABASE ──
        Connection        con = null;
        PreparedStatement ps  = null;

        try {
        	
            con = DBConnection.getConnection();

            String sql = "INSERT INTO contact_msgs " +
                         "(name, phone, email, subject, message) " +
                         "VALUES (?, ?, ?, ?, ?)";

            ps = con.prepareStatement(sql);
            ps.setString(1, name.trim());
            ps.setString(2, phone != null ? phone.trim() : "");
            ps.setString(3, email.trim());
            ps.setString(4, subject.trim());
            ps.setString(5, message.trim());

            int rows = ps.executeUpdate();
            System.out.println("✅ Rows inserted: " + rows);

            out.print("{\"status\":\"success\"," +
                      "\"message\":\"Message saved successfully!\"}");

        } catch (SQLException e) {
            System.out.println("❌ DB Error: " + e.getMessage());
            e.printStackTrace();
            out.print("{\"status\":\"error\"," +
                      "\"message\":\"DB Error: " + e.getMessage() + "\"}");
        } finally {
            try { if (ps  != null) ps.close();  } catch (Exception ignored) {}
            try { if (con != null) con.close(); } catch (Exception ignored) {}
        }
    }

    // Handle preflight OPTIONS request
    protected void doOptions(HttpServletRequest req,
                             HttpServletResponse res)
            throws ServletException, IOException {
        res.setHeader("Access-Control-Allow-Origin",  "*");
        res.setHeader("Access-Control-Allow-Methods", "POST,GET,OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setStatus(200);
    }
}