package com.vinod.main;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

public class LoginServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin",  "*");
        response.setHeader("Access-Control-Allow-Methods", "POST,GET,OPTIONS");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        PrintWriter out = response.getWriter();

        String email = request.getParameter("email");
        String pass  = request.getParameter("password");

        System.out.println("=== LOGIN CALLED ===");
        System.out.println("Email: " + email);

        if (email == null || email.trim().isEmpty() ||
            pass  == null || pass.trim().isEmpty()) {
            out.print("{\"status\":\"error\"," +
                      "\"message\":\"Email and password required\"}");
            return;
        }

        Connection        con = null;
        PreparedStatement ps  = null;

        try {
            con = DBConnection.getConnection();

            String sql = "SELECT id, fullname FROM users " +
                         "WHERE email = ? AND password = ?";
            ps = con.prepareStatement(sql);
            ps.setString(1, email.trim());
            ps.setString(2, pass);
            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                String userName = rs.getString("fullname");
                int    userId   = rs.getInt("id");

                HttpSession session = request.getSession();
                session.setAttribute("userId",    userId);
                session.setAttribute("userName",  userName);
                session.setAttribute("userEmail", email);

                System.out.println("✅ Login success: " + userName);

                out.print("{\"status\":\"success\"," +
                          "\"message\":\"Login successful!\"," +
                          "\"name\":\"" + userName + "\"}");
            } else {
                System.out.println("❌ Invalid credentials");
                out.print("{\"status\":\"error\"," +
                          "\"message\":\"Invalid email or password\"}");
            }

        } catch (SQLException e) {
            System.out.println("❌ Login DB Error: " + e.getMessage());
            e.printStackTrace();
            out.print("{\"status\":\"error\"," +
                      "\"message\":\"DB Error: " + e.getMessage() + "\"}");
        } finally {
            try { if (ps  != null) ps.close();  } catch (Exception ignored) {}
            try { if (con != null) con.close(); } catch (Exception ignored) {}
        }
    }

    protected void doOptions(HttpServletRequest req,
                             HttpServletResponse res)
            throws ServletException, IOException {
        res.setHeader("Access-Control-Allow-Origin",  "*");
        res.setHeader("Access-Control-Allow-Methods", "POST,GET,OPTIONS");
        res.setStatus(200);
    }
}