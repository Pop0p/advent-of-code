#!/usr/bin/env dotnet

var ids = File.ReadAllLines("./input.txt").CountBy(id => id);

var ordered = ids.OrderByDescending(id => id.Value).ToArray();

// P1
var most = ordered[..3].Aggregate(1, (acc, n) => acc * int.Parse(n.Key));
Console.WriteLine(most);

// P2
var least = ordered[^3..].Aggregate(1, (acc, n) => acc * int.Parse(n.Key));
Console.WriteLine(least);

    