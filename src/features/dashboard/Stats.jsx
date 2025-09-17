import React from "react";
import Stat from "./Stat.jsx";
import {
  HiOutlineBanknotes,
  HiOutlineBriefcase,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
} from "react-icons/hi2";
import { formatCurrency } from "../../utils/helpers.js";

function Stats({ bookings, confirmedStays, numDays, cabinCount }) {
  //1
  const numBookings = bookings.length;

  //2
  const sales = bookings.reduce((acc, booking) => acc + booking.totalPrice, 0);

  //3
  const checkins = confirmedStays.length;

  //4
  const occupation =
    confirmedStays.reduce((acc, booking) => acc + booking.numNights, 0) /
    (numDays * cabinCount);

  return (
    <>
      <Stat
        value={numBookings}
        title="Bookins"
        color="blue"
        icon={<HiOutlineBriefcase />}
      ></Stat>
      <Stat
        value={formatCurrency(sales)}
        title="Sales"
        color="green"
        icon={<HiOutlineBanknotes />}
      ></Stat>
      <Stat
        value={checkins}
        title="Check ins"
        color="indigo"
        icon={<HiOutlineCalendarDays />}
      ></Stat>
      <Stat
        value={`${Math.round(occupation * 100)}%`}
        title="Occupancy rate"
        color="yellow"
        icon={<HiOutlineChartBar />}
      ></Stat>
    </>
  );
}

export default Stats;
