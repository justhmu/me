"use client";

import DashboardInstrument from "@/components/instrument";
import useBouncingNumber from "@/hooks/useBouncingNumber";
import useIncrementingNumber from "@/hooks/useIncrementingNumber";
import styles from "./key-performance-indicators.module.css";

export default function KeyPerformanceIndicators() {
  const clvBaseValue = 9283.11;

  const traffic = useIncrementingNumber(28382, { increment: 5 });
  const customerAcquisitionCost = useBouncingNumber(150, { maxDelta: 25 });
  const bounceRate = useBouncingNumber(25, { maxDelta: 5 });
  const bounces = (bounceRate / 100) * traffic;
  const addToCartRate = useBouncingNumber(83.2, { maxDelta: 5 });
  const cartAbandonRate = useBouncingNumber(38.4, { maxDelta: 5 });
  const conversionRate = useBouncingNumber(54.7, { maxDelta: 5 });
  const conversions = (conversionRate / 100) * traffic;
  const averageOrderValue = useBouncingNumber(285.73, { maxDelta: 50 });
  const refundRate = useBouncingNumber(8.16, { maxDelta: 2 });
  const retentionRate = useBouncingNumber(68.7, { maxDelta: 5 });
  const customerLifetimeValue = useBouncingNumber(clvBaseValue, {
    maxDelta: 300,
  });

  return (
    <div className={styles["key-performance-indices"]}>
      <DashboardInstrument title="Traffic" value={traffic} unit="visitors" />
      <DashboardInstrument
        title="Customer Acquisition Cost"
        value={customerAcquisitionCost}
        prefix="USD"
        unit="per customer"
        decimals={2}
        tooltip="Marketing cost which attenuates profit."
      />
      <DashboardInstrument
        title="Bounces"
        value={bounces}
        maxValue={traffic}
        pType="linear"
        unit="vistors"
        tooltip="Visitors who leave without any meaningful interaction."
      />
      <DashboardInstrument
        title="Bounce Rate"
        value={bounceRate}
        maxValue={100}
        unit="% vistors"
        decimals={1}
        tooltip="Proportion of visitors who leave without any meaningful interaction."
      />
      <DashboardInstrument
        title="Add to Cart Rate"
        value={addToCartRate}
        maxValue={100}
        unit="% visitors"
        decimals={1}
      />
      <DashboardInstrument
        title="Cart Abandonment Rate"
        value={cartAbandonRate}
        maxValue={100}
        unit="% carts"
        decimals={1}
        tooltip="Indicator of issues with the checkout process, e.g. shipping costs prevented conversion."
      />
      <DashboardInstrument
        title="Conversions"
        value={conversions}
        maxValue={traffic}
        pType="linear"
        unit="visitors"
        tooltip="Visitors who make a purchase and convert into customers."
      />
      <DashboardInstrument
        title="Conversion Rate"
        value={conversionRate}
        maxValue={100}
        unit="% visitors"
        decimals={1}
        tooltip="Proportion of visitors who make a purchase and convert into customers."
      />
      <DashboardInstrument
        title="Average Order Value"
        value={averageOrderValue}
        maxValue={customerLifetimeValue}
        pType="linear"
        prefix="USD"
        decimals={2}
      />
      <DashboardInstrument
        title="Refund Rate"
        value={refundRate}
        maxValue={100}
        unit="% products"
        decimals={1}
        tooltip="Proportion of products being returned."
      />
      <DashboardInstrument
        title="Retention Rate"
        value={retentionRate}
        maxValue={100}
        unit="% customers"
        decimals={1}
        tooltip="Proportion of customers who are continuing to generate orders. It is costly to acquire new customers, so it's important to keep the ones you already have."
      />
      <DashboardInstrument
        title="Customer Lifetime Value"
        value={customerLifetimeValue}
        prefix="USD"
        decimals={2}
        tooltip="How much revenue a customer is expected to generate on average over the entire lifetime of their relationship with you."
      />
    </div>
  );
}
