const recipients = document.querySelectorAll(".recipient:not(.add-recipient)");
recipients.forEach((recipient) => {
  recipient.addEventListener("click", () => {
    recipients.forEach((item) => item.classList.remove("active"));
    recipient.classList.add("active");
  });
});

const pills = document.querySelectorAll(".amount-pill");
const amountInput = document.querySelector("#amount");
pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pills.forEach((item) => item.classList.remove("active"));
    pill.classList.add("active");
    const numeric = pill.textContent.replace("$", "").replace("k", "000");
    amountInput.value = Number(numeric).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  });
});