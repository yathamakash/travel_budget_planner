let activities = [];

function addActivity() {
  let name = document.getElementById("name").value;
  let cost = Number(document.getElementById("cost").value);
  let score = Number(document.getElementById("score").value);

  if (name === "" || cost <= 0 || score <= 0) {
    alert("Please enter valid activity details");
    return;
  }

  activities.push({
    name: name,
    cost: cost,
    score: score
  });

  displayActivities();

  document.getElementById("name").value = "";
  document.getElementById("cost").value = "";
  document.getElementById("score").value = "";
}

function displayActivities() {
  let list = document.getElementById("activityList");
  list.innerHTML = "";

  activities.forEach(function(activity) {
    list.innerHTML += `
      <tr>
        <td>${activity.name}</td>
        <td>${activity.cost}</td>
        <td>${activity.score}</td>
      </tr>
    `;
  });
}

function runGreedy() {
  let budget = Number(document.getElementById("budget").value);

  if (budget <= 0 || activities.length === 0) {
    alert("Enter budget and add activities first");
    return;
  }

  let sorted = [...activities].sort(function(a, b) {
    return (b.score / b.cost) - (a.score / a.cost);
  });

  let selected = [];
  let totalCost = 0;
  let totalScore = 0;

  for (let activity of sorted) {
    if (totalCost + activity.cost <= budget) {
      selected.push(activity);
      totalCost += activity.cost;
      totalScore += activity.score;
    }
  }

  showResult("Greedy Algorithm", selected, totalCost, totalScore);
}

function runDP() {
  let budget = Number(document.getElementById("budget").value);

  if (budget <= 0 || activities.length === 0) {
    alert("Enter budget and add activities first");
    return;
  }

  let n = activities.length;
  let dp = Array.from({ length: n + 1 }, function() {
    return Array(budget + 1).fill(0);
  });

  for (let i = 1; i <= n; i++) {
    let cost = activities[i - 1].cost;
    let score = activities[i - 1].score;

    for (let w = 0; w <= budget; w++) {
      if (cost <= w) {
        dp[i][w] = Math.max(
          score + dp[i - 1][w - cost],
          dp[i - 1][w]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  let selected = [];
  let w = budget;
  let totalCost = 0;

  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      selected.push(activities[i - 1]);
      totalCost += activities[i - 1].cost;
      w -= activities[i - 1].cost;
    }
  }

  let totalScore = dp[n][budget];

  showResult("Dynamic Programming", selected, totalCost, totalScore);
}

function showResult(algorithm, selected, totalCost, totalScore) {
  let result = document.getElementById("result");

  if (selected.length === 0) {
    result.innerHTML = "No activity can be selected within this budget.";
    return;
  }

  let names = selected.map(function(activity) {
    return activity.name;
  }).join(", ");

  result.innerHTML = `
    <strong>Algorithm Used:</strong> ${algorithm}<br>
    <strong>Selected Activities:</strong> ${names}<br>
    <strong>Total Cost:</strong> ₹${totalCost}<br>
    <strong>Total Enjoyment Score:</strong> ${totalScore}
  `;
}