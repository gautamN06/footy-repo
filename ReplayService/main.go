package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
)

const url = "https://raw.githubusercontent.com/statsbomb/open-data/master/data/events/3869685.json"

// Only the fields we need; Go ignores the rest.
type Named struct {
	Name string `json:"name"`
}

type Shot struct {
	Outcome Named `json:"outcome"`
}

type Event struct {
	Index    int       `json:"index"`
	Minute   int       `json:"minute"`
	Second   int       `json:"second"`
	Type     Named     `json:"type"`
	Team     Named     `json:"team"`
	Player   Named     `json:"player"`
	Location []float64 `json:"location"`
	Period   int       `json:"period"`
	Shot     *Shot     `json:"shot"`
}

func main() {
	resp, err := http.Get(url)
	if err != nil {
		log.Fatal(err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		log.Fatalf("download failed: %s", resp.Status)
	}

	var events []Event
	if err := json.NewDecoder(resp.Body).Decode(&events); err != nil {
		log.Fatal(err)
	}

	fmt.Println("events:", len(events))
	for _, e := range events[:10] {
		fmt.Printf("%02d:%02d %-12s %-20s %s %v\n",
			e.Minute, e.Second, e.Type.Name, e.Team.Name, e.Player.Name, e.Location)
	}

	fmt.Println("--- shots ---")
	for _, e := range events {
		if e.Type.Name == "Shot" && e.Shot.Outcome.Name == "Goal" {
			fmt.Println(e.Period, e.Minute, e.Player.Name)
		}
	}

	// Download the lineups, which include nicknames
	lineResp, err := http.Get("https://raw.githubusercontent.com/statsbomb/open-data/master/data/lineups/3869685.json")
	if err != nil {
		log.Fatal(err)
	}
	defer lineResp.Body.Close()

	var teams []struct {
		Lineup []struct {
			Name     string `json:"player_name"`
			Nickname string `json:"player_nickname"`
		} `json:"lineup"`
	}
	if err := json.NewDecoder(lineResp.Body).Decode(&teams); err != nil {
		log.Fatal(err)
	}

	// A map: full name -> nickname
	nicknames := map[string]string{}
	for _, t := range teams {
		for _, p := range t.Lineup {
			if p.Nickname != "" {
				nicknames[p.Name] = p.Nickname
			}
		}
	}

	// Swap the names in our events
	for i := range events {
		if nick, ok := nicknames[events[i].Player.Name]; ok {
			events[i].Player.Name = nick
		}
	}

	out, err := json.Marshal(events)
	if err != nil {
		log.Fatal(err)
	}
	if err := os.WriteFile("match.json", out, 0644); err != nil {
		log.Fatal(err)
	}
	fmt.Println("saved match.json")
}
