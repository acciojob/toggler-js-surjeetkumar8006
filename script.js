const toggles = document.querySelectorAll(".toggle");

toggles.forEach(toggle => {
  toggle.addEventListener("change", () => {
    const checkedToggles = Array.from(toggles).filter(t => t.checked);

    // Allow only two at a time
    if (checkedToggles.length > 2) {
      // Uncheck one of the previously checked ones
      const firstChecked = checkedToggles[0];
      firstChecked.checked = false;
    }

    // Change color based on checked state
    toggles.forEach(t => {
      if (t.checked) {
        t.style.accentColor = "green";
      } else {
        t.style.accentColor = "#666";
      }
    });
  });
});
