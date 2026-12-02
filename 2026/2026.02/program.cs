#!/usr/bin/env dotnet

const string waypoints = "roygbv";
var program = File.ReadAllText("./input.txt").ToCharArray();

// P1
Console.WriteLine(Travel(program));
// P2
var ordered = program.OrderBy(c => Array.IndexOf(['r', 'v', 'b', 'g', 'y', 'o'], c)).ToArray();
Console.WriteLine(Travel(ordered));

return;

int Travel(char[] instructions)
{
    var traveledDistance = 0;
    var currentPosition = 0;
    foreach (var t in instructions)
    {
        var target = waypoints.IndexOf(t);
        if (currentPosition >= target)
            traveledDistance += waypoints.Length - (currentPosition - target);
        else
            traveledDistance += Math.Abs(currentPosition - target);

        currentPosition = target;
    }


    return traveledDistance;
}