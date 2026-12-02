#!/usr/bin/env dotnet

const string waypoints = "roygbv";
var program = File.ReadAllText("./input.txt").ToCharArray();

// P1
Console.WriteLine(Travel(program));
// P2
char[] rearranged = [waypoints[0], ..waypoints[1..].Reverse()];
Console.WriteLine(Travel([.. program.OrderBy(c => Array.IndexOf(rearranged, c))]));

return;

int Travel(char[] instructions)
{
    var traveledDistance = 0;
    var currentPosition = 0;
    foreach (var t in instructions)
    {
        var nextPosition = waypoints.IndexOf(t);
        var target = nextPosition - currentPosition;
        traveledDistance += (target + waypoints.Length - 1) % waypoints.Length + 1;
        currentPosition = nextPosition;
    }


    return traveledDistance;
}