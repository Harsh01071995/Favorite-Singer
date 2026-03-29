document.addEventListener("DOMContentLoaded", function () {
  const singers = [
    {
      name: "Arijit Singh",
      dob: "25 April 1987",
      bestSongs: "Tum Hi Ho, Kesariya"
    },
    {
      name: "Shreya Ghoshal",
      dob: "12 March 1984",
      bestSongs: "Teri Ore, Sun Raha Hai"
    },
    {
      name: "Atif Aslam",
      dob: "12 March 1983",
      bestSongs: "Jeena Jeena, Tera Hone Laga Hoon"
    },
    {
      name: "Sonu Nigam",
      dob: "30 July 1973",
      bestSongs: "Kal Ho Naa Ho, Abhi Mujh Mein Kahin"
    }
  ];

  const tableBody = document.getElementById("singerTableBody");

  singers.forEach(function (singer) {
    let row = `
      <tr>
        <td>${singer.name}</td>
        <td>${singer.dob}</td>
        <td>${singer.bestSongs}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
});