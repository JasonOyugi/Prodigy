export function formatCurrency(
    value: number,
    currency: string = "USD",
    locale: string = "en-US"
  ) {
    if (currency === "KES") {
      return `KSh ${new Intl.NumberFormat("en-KE", { maximumFractionDigits: 2 }).format(value)}`
    }

    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value)
  }
