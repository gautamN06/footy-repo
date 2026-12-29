using Backend.Models;

namespace Backend.Data;

public static class DbSeeder
{
    public static void Seed(FootballDbContext db)
    {
        // Create teams if they do not already exist.
        if (!db.Teams.Any(t => t.Name == "Arsenal"))
        {
            db.Teams.Add(new Team
            {
                Name = "Arsenal",
                Country = "England"
            });
        }

        if (!db.Teams.Any(t => t.Name == "Liverpool"))
        {
            db.Teams.Add(new Team
            {
                Name = "Liverpool",
                Country = "England"
            });
        }

        // Save teams so they have database IDs.
        db.SaveChanges();

        // Do not insert duplicate players.
        if (db.Players.Any())
        {
            return;
        }

        var arsenal = db.Teams.Single(t => t.Name == "Arsenal");
        var liverpool = db.Teams.Single(t => t.Name == "Liverpool");

        var players = new List<Player>
        {
            // =========================
            // ARSENAL
            // =========================

            new Player
            {
                Name = "David Raya",
                TeamId = arsenal.Id,
                Position = "GK",
                Age = 30,
                Nationality = "Spain",
                ShirtNumber = 1
            },

            new Player
            {
                Name = "Kepa Arrizabalaga",
                TeamId = arsenal.Id,
                Position = "GK",
                Age = 31,
                Nationality = "Spain",
                ShirtNumber = 13
            },

            new Player
            {
                Name = "Illan Meslier",
                TeamId = arsenal.Id,
                Position = "GK",
                Age = 26,
                Nationality = "France",
                ShirtNumber = 30
            },

            new Player
            {
                Name = "William Saliba",
                TeamId = arsenal.Id,
                Position = "CB",
                Age = 25,
                Nationality = "France",
                ShirtNumber = 2
            },

            new Player
            {
                Name = "Cristhian Mosquera",
                TeamId = arsenal.Id,
                Position = "CB",
                Age = 22,
                Nationality = "Spain",
                ShirtNumber = 3
            },

            new Player
            {
                Name = "Ben White",
                TeamId = arsenal.Id,
                Position = "RB",
                Age = 28,
                Nationality = "England",
                ShirtNumber = 4
            },

            new Player
            {
                Name = "Piero Hincapié",
                TeamId = arsenal.Id,
                Position = "CB",
                Age = 24,
                Nationality = "Ecuador",
                ShirtNumber = 5
            },

            new Player
            {
                Name = "Gabriel Magalhães",
                TeamId = arsenal.Id,
                Position = "CB",
                Age = 28,
                Nationality = "Brazil",
                ShirtNumber = 6
            },

            new Player
            {
                Name = "Jurriën Timber",
                TeamId = arsenal.Id,
                Position = "RB",
                Age = 25,
                Nationality = "Netherlands",
                ShirtNumber = 12
            },

            new Player
            {
                Name = "Ezri Konsa",
                TeamId = arsenal.Id,
                Position = "CB",
                Age = 28,
                Nationality = "England",
                ShirtNumber = 15
            },

            new Player
            {
                Name = "Riccardo Calafiori",
                TeamId = arsenal.Id,
                Position = "LB",
                Age = 24,
                Nationality = "Italy",
                ShirtNumber = 33
            },

            new Player
            {
                Name = "Myles Lewis-Skelly",
                TeamId = arsenal.Id,
                Position = "LB",
                Age = 19,
                Nationality = "England",
                ShirtNumber = 49
            },

            new Player
            {
                Name = "Martin Ødegaard",
                TeamId = arsenal.Id,
                Position = "AM",
                Age = 27,
                Nationality = "Norway",
                ShirtNumber = 8
            },

            new Player
            {
                Name = "Eberechi Eze",
                TeamId = arsenal.Id,
                Position = "AM",
                Age = 28,
                Nationality = "England",
                ShirtNumber = 10
            },

            new Player
            {
                Name = "Mikel Merino",
                TeamId = arsenal.Id,
                Position = "CM",
                Age = 30,
                Nationality = "Spain",
                ShirtNumber = 23
            },

            new Player
            {
                Name = "Martin Zubimendi",
                TeamId = arsenal.Id,
                Position = "DM",
                Age = 27,
                Nationality = "Spain",
                ShirtNumber = 36
            },

            new Player
            {
                Name = "Bruno Guimarães",
                TeamId = arsenal.Id,
                Position = "CM",
                Age = 28,
                Nationality = "Brazil",
                ShirtNumber = 39
            },

            new Player
            {
                Name = "Declan Rice",
                TeamId = arsenal.Id,
                Position = "DM",
                Age = 27,
                Nationality = "England",
                ShirtNumber = 41
            },

            new Player
            {
                Name = "Max Dowman",
                TeamId = arsenal.Id,
                Position = "AM",
                Age = 16,
                Nationality = "England",
                ShirtNumber = 56
            },

            new Player
            {
                Name = "Bukayo Saka",
                TeamId = arsenal.Id,
                Position = "RW",
                Age = 25,
                Nationality = "England",
                ShirtNumber = 7
            },

            new Player
            {
                Name = "Gabriel Jesus",
                TeamId = arsenal.Id,
                Position = "ST",
                Age = 29,
                Nationality = "Brazil",
                ShirtNumber = 9
            },

            new Player
            {
                Name = "Gabriel Martinelli",
                TeamId = arsenal.Id,
                Position = "LW",
                Age = 25,
                Nationality = "Brazil",
                ShirtNumber = 11
            },

            new Player
            {
                Name = "Viktor Gyökeres",
                TeamId = arsenal.Id,
                Position = "ST",
                Age = 28,
                Nationality = "Sweden",
                ShirtNumber = 14
            },

            new Player
            {
                Name = "Christos Tzolis",
                TeamId = arsenal.Id,
                Position = "LW",
                Age = 24,
                Nationality = "Greece",
                ShirtNumber = 17
            },

            new Player
            {
                Name = "Noni Madueke",
                TeamId = arsenal.Id,
                Position = "RW",
                Age = 24,
                Nationality = "England",
                ShirtNumber = 20
            },

            new Player
            {
                Name = "Kai Havertz",
                TeamId = arsenal.Id,
                Position = "ST",
                Age = 27,
                Nationality = "Germany",
                ShirtNumber = 29
            },


            // =========================
            // LIVERPOOL
            // =========================

            new Player
            {
                Name = "Alisson Becker",
                TeamId = liverpool.Id,
                Position = "GK",
                Age = 33,
                Nationality = "Brazil",
                ShirtNumber = 1
            },

            new Player
            {
                Name = "Giorgi Mamardashvili",
                TeamId = liverpool.Id,
                Position = "GK",
                Age = 25,
                Nationality = "Georgia",
                ShirtNumber = 25
            },

            new Player
            {
                Name = "Freddie Woodman",
                TeamId = liverpool.Id,
                Position = "GK",
                Age = 29,
                Nationality = "England",
                ShirtNumber = 28
            },

            new Player
            {
                Name = "Vítězslav Jaroš",
                TeamId = liverpool.Id,
                Position = "GK",
                Age = 25,
                Nationality = "Czech Republic",
                ShirtNumber = 56
            },

            new Player
            {
                Name = "Joe Gomez",
                TeamId = liverpool.Id,
                Position = "CB",
                Age = 29,
                Nationality = "England",
                ShirtNumber = 2
            },

            new Player
            {
                Name = "Virgil van Dijk",
                TeamId = liverpool.Id,
                Position = "CB",
                Age = 35,
                Nationality = "Netherlands",
                ShirtNumber = 4
            },

            new Player
            {
                Name = "Jérémy Jacquet",
                TeamId = liverpool.Id,
                Position = "CB",
                Age = 21,
                Nationality = "France",
                ShirtNumber = 5
            },

            new Player
            {
                Name = "Milos Kerkez",
                TeamId = liverpool.Id,
                Position = "LB",
                Age = 22,
                Nationality = "Hungary",
                ShirtNumber = 6
            },

            new Player
            {
                Name = "Conor Bradley",
                TeamId = liverpool.Id,
                Position = "RB",
                Age = 23,
                Nationality = "Northern Ireland",
                ShirtNumber = 12
            },

            new Player
            {
                Name = "Giovanni Leoni",
                TeamId = liverpool.Id,
                Position = "CB",
                Age = 19,
                Nationality = "Italy",
                ShirtNumber = 15
            },

            new Player
            {
                Name = "Kostas Tsimikas",
                TeamId = liverpool.Id,
                Position = "LB",
                Age = 30,
                Nationality = "Greece",
                ShirtNumber = 21
            },

            new Player
            {
                Name = "Jeremie Frimpong",
                TeamId = liverpool.Id,
                Position = "RB",
                Age = 25,
                Nationality = "Netherlands",
                ShirtNumber = 30
            },

            new Player
            {
                Name = "Ronald Araújo",
                TeamId = liverpool.Id,
                Position = "CB",
                Age = 27,
                Nationality = "Uruguay",
                ShirtNumber = 33
            },

            new Player
            {
                Name = "Luke Chambers",
                TeamId = liverpool.Id,
                Position = "LB",
                Age = 22,
                Nationality = "England",
                ShirtNumber = 44
            },

            new Player
            {
                Name = "Isaac Mabaya",
                TeamId = liverpool.Id,
                Position = "RB",
                Age = 21,
                Nationality = "England",
                ShirtNumber = 52
            },

            new Player
            {
                Name = "Florian Wirtz",
                TeamId = liverpool.Id,
                Position = "AM",
                Age = 23,
                Nationality = "Germany",
                ShirtNumber = 7
            },

            new Player
            {
                Name = "Dominik Szoboszlai",
                TeamId = liverpool.Id,
                Position = "AM",
                Age = 25,
                Nationality = "Hungary",
                ShirtNumber = 8
            },

            new Player
            {
                Name = "Alexis Mac Allister",
                TeamId = liverpool.Id,
                Position = "CM",
                Age = 27,
                Nationality = "Argentina",
                ShirtNumber = 10
            },

            new Player
            {
                Name = "Ryan Gravenberch",
                TeamId = liverpool.Id,
                Position = "CM",
                Age = 24,
                Nationality = "Netherlands",
                ShirtNumber = 38
            },

            new Player
            {
                Name = "James McConnell",
                TeamId = liverpool.Id,
                Position = "CM",
                Age = 21,
                Nationality = "England",
                ShirtNumber = 53
            },

            new Player
            {
                Name = "Wataru Endo",
                TeamId = liverpool.Id,
                Position = "DM",
                Age = 33,
                Nationality = "Japan",
                ShirtNumber = 3
            },

            new Player
            {
                Name = "Alexander Isak",
                TeamId = liverpool.Id,
                Position = "ST",
                Age = 26,
                Nationality = "Sweden",
                ShirtNumber = 9
            },

            new Player
            {
                Name = "Cody Gakpo",
                TeamId = liverpool.Id,
                Position = "LW",
                Age = 27,
                Nationality = "Netherlands",
                ShirtNumber = 18
            },

            new Player
            {
                Name = "Hugo Ekitiké",
                TeamId = liverpool.Id,
                Position = "ST",
                Age = 24,
                Nationality = "France",
                ShirtNumber = 22
            },

            new Player
            {
                Name = "Bradley Barcola",
                TeamId = liverpool.Id,
                Position = "LW",
                Age = 24,
                Nationality = "France",
                ShirtNumber = 29
            },

            new Player
            {
                Name = "Federico Chiesa",
                TeamId = liverpool.Id,
                Position = "RW",
                Age = 28,
                Nationality = "Italy",
                ShirtNumber = 14
            }
        };

        db.Players.AddRange(players);
        db.SaveChanges();
    }
    public static void AddMissingPlayers(FootballDbContext db)
{
    var liverpool = db.Teams.Single(t => t.Name == "Liverpool");

    var squad = new (string Name, string Position, int Age, string Nationality, int Number)[]
    {
        ("Harvey Davies", "GK", 23, "England", 95),
        ("Trey Nyoni", "CM", 19, "England", 42),
        ("Víctor Muñoz", "LW", 23, "Spain", 23),
        ("Lewis Koumas", "ST", 21, "Wales", 67),
        ("Rio Ngumoha", "LW", 18, "England", 73),
        ("Jayden Danns", "ST", 20, "England", 76),
    };

    foreach (var p in squad)
    {
        if (db.Players.Any(x => x.TeamId == liverpool.Id && x.Name == p.Name))
            continue;

        db.Players.Add(new Player
        {
            Name = p.Name, Position = p.Position, Age = p.Age,
            Nationality = p.Nationality, ShirtNumber = p.Number,
            TeamId = liverpool.Id
        });
    }

    db.SaveChanges();
}
}
