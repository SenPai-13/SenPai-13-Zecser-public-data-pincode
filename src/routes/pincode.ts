// routes/pincode.ts
import { Router } from "express";
import axios from "axios";

const router = Router();

router.get("/:code", async (req, res) => {
  const { code } = req.params;

  try {
    const response = await axios.get(
      `https://api.postalpincode.in/pincode/${code}`
    );
    const data = response.data?.[0];

    if (data.Status === "Success") {
      res.json({
        pincode: code,
        postOffices: data.PostOffice.map((po: any) => ({
          name: po.Name,
          district: po.District,
          state: po.State,
          country: po.Country,
        })),
      });
    } else {
      res.status(404).json({ error: "Invalid pincode or no data found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch pincode data" });
  }
});

export default router;
