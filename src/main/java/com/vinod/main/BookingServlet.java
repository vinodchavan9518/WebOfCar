package com.vinod.main;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.text.SimpleDateFormat;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class BookingServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin",  "*");
        response.setHeader("Access-Control-Allow-Methods", "POST,GET,OPTIONS");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        PrintWriter out = response.getWriter();

        String name       = request.getParameter("name");
        String phone      = request.getParameter("phone");
        String carName    = request.getParameter("carName");
        String priceStr   = request.getParameter("priceDay");
        String pickupStr  = request.getParameter("pickupDate");
        String returnStr  = request.getParameter("returnDate");

        System.out.println("=== BOOKING CALLED ===");
        System.out.println("Name: " + name + " | Car: " + carName);
        System.out.println("Pickup: " + pickupStr + " | Return: " + returnStr);

        if (name     == null || name.trim().isEmpty()    ||
            phone    == null || phone.trim().isEmpty()   ||
            carName  == null || carName.trim().isEmpty() ||
            priceStr == null || pickupStr == null || returnStr == null) {
            out.print("{\"status\":\"error\"," +
                      "\"message\":\"All fields are required\"}");
            return;
        }

        Connection        con = null;
        PreparedStatement ps  = null;

        try {
            con = DBConnection.getConnection();

            SimpleDateFormat sdf   = new SimpleDateFormat("yyyy-MM-dd");
            java.util.Date pickup  = sdf.parse(pickupStr);
            java.util.Date returnD = sdf.parse(returnStr);

            int days = (int)((returnD.getTime() - pickup.getTime()) / 86400000L);

            if (days <= 0) {
                out.print("{\"status\":\"error\"," +
                          "\"message\":\"Return date must be after pickup\"}");
                return;
            }

            int priceDay   = Integer.parseInt(priceStr.trim());
            int totalPrice = days * priceDay;

            String sql = "INSERT INTO bookings " +
                         "(user_name, phone, car_name, price_day, " +
                         " pickup_date, return_date, total_price, days) " +
                         "VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

            ps = con.prepareStatement(sql);
            ps.setString(1, name.trim());
            ps.setString(2, phone.trim());
            ps.setString(3, carName.trim());
            ps.setInt(4,    priceDay);
            ps.setDate(5,   new java.sql.Date(pickup.getTime()));
            ps.setDate(6,   new java.sql.Date(returnD.getTime()));
            ps.setInt(7,    totalPrice);
            ps.setInt(8,    days);

            int rows = ps.executeUpdate();
            System.out.println("✅ Booking saved, rows: " + rows +
                               " | Total: ₹" + totalPrice);

            out.print("{\"status\":\"success\"," +
                      "\"message\":\"Booking confirmed!\"," +
                      "\"days\":"  + days  + "," +
                      "\"total\":" + totalPrice + "}");

        } catch (Exception e) {
            System.out.println("❌ Booking Error: " + e.getMessage());
            e.printStackTrace();
            out.print("{\"status\":\"error\"," +
                      "\"message\":\"Error: " + e.getMessage() + "\"}");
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


