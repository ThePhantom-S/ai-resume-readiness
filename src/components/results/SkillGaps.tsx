import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ExternalLink, BookOpen, Code2, Video } from "lucide-react";

interface RoadmapItem {
  title: string;
  items: string[];
}

interface SkillGapsProps {
  missingCoreSkills: string[];
  practicalGaps: string[];
  roadmap: {
    thirtyDays: RoadmapItem;
    sixtyDays: RoadmapItem;
    ninetyDays: RoadmapItem;
  };
}

type ResourceType = "leetcode" | "article" | "video" | "documentation";

interface DailyPlan {
  day: number;
  topic: string;
  task: string;
  resources: {
    type: ResourceType;
    name: string;
    url: string;
  }[];
  estimatedHours: number;
}

const generateDailyPlan = (days: number): DailyPlan[] => {
  const plans: DailyPlan[] = [];
  
  const topics30 = [
    { topic: "Arrays & Hashing", tasks: ["Two Sum", "Contains Duplicate", "Valid Anagram", "Group Anagrams", "Top K Frequent Elements", "Product of Array Except Self", "Encode and Decode Strings"] },
    { topic: "Two Pointers", tasks: ["Valid Palindrome", "3Sum", "Container With Most Water", "Trapping Rain Water"] },
    { topic: "Sliding Window", tasks: ["Best Time to Buy and Sell Stock", "Longest Substring Without Repeating", "Longest Repeating Character Replacement", "Minimum Window Substring"] },
    { topic: "Stack", tasks: ["Valid Parentheses", "Min Stack", "Evaluate Reverse Polish Notation", "Generate Parentheses", "Daily Temperatures", "Car Fleet"] },
    { topic: "Binary Search", tasks: ["Binary Search", "Search a 2D Matrix", "Koko Eating Bananas", "Find Minimum in Rotated Sorted Array", "Search in Rotated Sorted Array", "Time Based Key-Value Store"] },
  ];

  const topics60 = [
    { topic: "Linked List", tasks: ["Reverse Linked List", "Merge Two Sorted Lists", "Reorder List", "Remove Nth Node From End", "Copy List with Random Pointer", "Add Two Numbers", "Linked List Cycle"] },
    { topic: "Trees", tasks: ["Invert Binary Tree", "Maximum Depth of Binary Tree", "Diameter of Binary Tree", "Balanced Binary Tree", "Same Tree", "Subtree of Another Tree", "Lowest Common Ancestor of BST"] },
    { topic: "Heap / Priority Queue", tasks: ["Kth Largest Element in Stream", "Last Stone Weight", "K Closest Points to Origin", "Task Scheduler", "Design Twitter", "Find Median from Data Stream"] },
    { topic: "Backtracking", tasks: ["Subsets", "Combination Sum", "Permutations", "Word Search", "Palindrome Partitioning", "Letter Combinations of Phone Number", "N-Queens"] },
    { topic: "Graphs", tasks: ["Number of Islands", "Clone Graph", "Max Area of Island", "Pacific Atlantic Water Flow", "Surrounded Regions", "Rotting Oranges", "Course Schedule"] },
  ];

  const topics90 = [
    { topic: "Dynamic Programming 1D", tasks: ["Climbing Stairs", "Min Cost Climbing Stairs", "House Robber", "House Robber II", "Longest Palindromic Substring", "Palindromic Substrings", "Decode Ways", "Coin Change"] },
    { topic: "Dynamic Programming 2D", tasks: ["Unique Paths", "Longest Common Subsequence", "Best Time to Buy and Sell Stock with Cooldown", "Target Sum", "Interleaving String", "Longest Increasing Path in Matrix", "Edit Distance"] },
    { topic: "Greedy", tasks: ["Maximum Subarray", "Jump Game", "Jump Game II", "Gas Station", "Hand of Straights", "Merge Triplets to Form Target", "Partition Labels", "Valid Parenthesis String"] },
    { topic: "Intervals", tasks: ["Insert Interval", "Merge Intervals", "Non-overlapping Intervals", "Meeting Rooms", "Meeting Rooms II", "Minimum Interval to Include Each Query"] },
    { topic: "Advanced Topics", tasks: ["System Design Basics", "API Rate Limiting", "Caching Strategies", "Database Indexing", "Message Queues", "Load Balancing", "Microservices Patterns"] },
  ];

  let topicSet = topics30;
  if (days === 60) topicSet = [...topics30, ...topics60];
  if (days === 90) topicSet = [...topics30, ...topics60, ...topics90];

  let dayCounter = 1;
  const daysPerTopic = Math.ceil(days / topicSet.length);

  for (const topicGroup of topicSet) {
    const tasksPerDay = Math.ceil(topicGroup.tasks.length / daysPerTopic);
    let taskIndex = 0;

    for (let d = 0; d < daysPerTopic && dayCounter <= days; d++) {
      const dailyTasks = topicGroup.tasks.slice(taskIndex, taskIndex + tasksPerDay);
      taskIndex += tasksPerDay;

      if (dailyTasks.length === 0) continue;

      plans.push({
        day: dayCounter,
        topic: topicGroup.topic,
        task: dailyTasks.join(", "),
        resources: dailyTasks.slice(0, 2).map((task, idx) => ({
          type: idx === 0 ? "leetcode" as ResourceType : "article" as ResourceType,
          name: idx === 0 ? `LeetCode: ${task}` : `NeetCode: ${task}`,
          url: idx === 0 
            ? `https://leetcode.com/problems/${task.toLowerCase().replace(/\s+/g, '-')}/`
            : `https://neetcode.io/problems/${task.toLowerCase().replace(/\s+/g, '-')}`,
        })),
        estimatedHours: 2 + Math.random(),
      });
      dayCounter++;
    }
  }

  return plans.slice(0, days);
};

const SkillGaps = ({
  missingCoreSkills,
  practicalGaps,
}: SkillGapsProps) => {
  const [selectedDays, setSelectedDays] = useState<string>("30");
  const dailyPlan = generateDailyPlan(parseInt(selectedDays));

  const getResourceIcon = (type: ResourceType) => {
    switch (type) {
      case "leetcode":
        return Code2;
      case "article":
        return BookOpen;
      case "video":
        return Video;
      default:
        return ExternalLink;
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Missing Core Skills */}
        <div className="card-elevated overflow-hidden">
          <div className="px-5 py-4 border-b border-border bg-muted/30">
            <h3 className="section-header mb-0">Missing Core Skills</h3>
          </div>
          <div className="p-5">
            <ul className="evidence-list">
              {missingCoreSkills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Practical Gaps */}
        <div className="card-elevated overflow-hidden">
          <div className="px-5 py-4 border-b border-border bg-muted/30">
            <h3 className="section-header mb-0">Practical Gaps</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Implementation-level deficiencies
            </p>
          </div>
          <div className="p-5">
            <ul className="evidence-list">
              {practicalGaps.map((gap, index) => (
                <li key={index}>{gap}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Daily Study Plan */}
      <div className="card-elevated overflow-hidden">
        <div className="px-5 py-4 border-b border-border bg-muted/30 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="section-header mb-0">Daily Study Plan</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Day-by-day roadmap with LeetCode problems and resources
            </p>
          </div>
          <Select value={selectedDays} onValueChange={setSelectedDays}>
            <SelectTrigger className="w-[140px] h-9 bg-background">
              <SelectValue placeholder="Select duration" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="30">30 Days</SelectItem>
              <SelectItem value="60">60 Days</SelectItem>
              <SelectItem value="90">90 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="w-[60px] text-center font-semibold">Day</TableHead>
                <TableHead className="w-[150px] font-semibold">Topic</TableHead>
                <TableHead className="font-semibold">Task / Problem</TableHead>
                <TableHead className="w-[250px] font-semibold">Resources</TableHead>
                <TableHead className="w-[80px] text-center font-semibold">Hours</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dailyPlan.map((plan) => (
                <TableRow key={plan.day} className="hover:bg-muted/20">
                  <TableCell className="text-center font-mono text-sm font-medium text-primary">
                    {plan.day}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-foreground">
                      {plan.topic}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {plan.task}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1.5">
                      {plan.resources.map((resource, idx) => {
                        const Icon = getResourceIcon(resource.type);
                        return (
                          <a
                            key={idx}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                          >
                            <Icon className="w-3 h-3" />
                            <span className="truncate max-w-[180px]">{resource.name}</span>
                          </a>
                        );
                      })}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-sm text-muted-foreground font-mono">
                      {plan.estimatedHours.toFixed(1)}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Summary */}
        <div className="px-5 py-4 border-t border-border bg-muted/20">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Total days: <span className="font-semibold text-foreground">{selectedDays}</span>
            </span>
            <span className="text-muted-foreground">
              Estimated total hours:{" "}
              <span className="font-semibold text-foreground">
                {dailyPlan.reduce((acc, p) => acc + p.estimatedHours, 0).toFixed(0)}h
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillGaps;