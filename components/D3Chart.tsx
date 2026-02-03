
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { NodeData, Recipe, Season } from '../types/index';

interface D3ChartProps {
  nodes: NodeData[];
  recipes: Recipe[];
  currentSeason: Season;
  activeNodeId: string | null;
  onNodeHover: (id: string) => void;
  onNodeClick: (id: string) => void;
}

export const D3Chart: React.FC<D3ChartProps> = ({ 
  nodes, 
  recipes, 
  currentSeason, 
  activeNodeId, 
  onNodeHover,
  onNodeClick
}) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const drawChart = () => {
        if (!chartRef.current) return;

        const width = chartRef.current.offsetWidth;
        const height = chartRef.current.offsetHeight;
        
        // Mobile & Landscape optimization
        const isMobile = width < 768;
        const isLandscapeMobile = isMobile && width > height; // Phone in landscape
        
        // Adjust padding: Less padding on landscape mobile to maximize vertical space
        const padding = isLandscapeMobile ? 30 : (isMobile ? 60 : 120); 
        
        const radius = Math.min(width, height) / 2 - padding;

        // 1. Clean up
        (d3 as any).select(chartRef.current).selectAll("*").remove();

        const svg = (d3 as any).select(chartRef.current)
          .append("svg")
          .attr("width", width)
          .attr("height", height)
          .append("g")
          .attr("transform", `translate(${width / 2},${height / 2})`);

        // 2. Data Hierarchy
        const rootData = {
            name: "root",
            children: ["SP", "SU", "AU", "WI"].map((s) => ({
                name: s,
                children: nodes.filter((n) => n.season === s),
            })),
        };

        const root = (d3 as any).hierarchy(rootData);
        
        // 3. Cluster Layout
        const tree = (d3 as any).cluster()
            .size([360, radius]);
        
        tree(root);

        // 4. Line Generator (Radial)
        const line = (d3 as any).lineRadial()
          .curve((d3 as any).curveBundle.beta(0.85))
          .radius((d: any) => d.y)
          .angle((d: any) => (d.x * Math.PI) / 180);

        // 5. Prepare Links Data
        const leaves = root.leaves();
        const nodeMap = new Map();
        leaves.forEach((d: any) => {
            nodeMap.set(d.data.id, d);
        });

        const linksData: any[] = [];
        recipes
          .filter((r) => r.primarySeason === currentSeason)
          .forEach((r) => {
            const source = nodeMap.get(r.ids[0]);
            const target = nodeMap.get(r.ids[1]);
            
            if (source && target) {
                const isActive = activeNodeId && r.ids.includes(activeNodeId);
                linksData.push({
                    path: source.path(target),
                    recipe: r,
                    isActive: isActive
                });
            }
          });

        // 6. Draw Links (Paths)
        svg.append("g")
          .attr("class", "links-layer")
          .selectAll("path")
          .data(linksData)
          .join("path")
          .attr("class", (d: any) => `link ${d.isActive ? "active" : ""}`)
          .attr("d", (d: any) => line(d.path))
          .style("fill", "none")
          .style("stroke-opacity", (d: any) => d.isActive ? 0.8 : 0.1)
          .style("stroke-width", (d: any) => d.isActive ? 2 : 1)
          .style("stroke", "var(--active-color)");

        // 7. Draw Nodes (Text & Interaction)
        const nodeGroup = svg.append("g")
          .attr("class", "nodes-layer")
          .selectAll("g")
          .data(leaves)
          .join("g")
          .attr("transform", (d: any) => `rotate(${d.x - 90})translate(${d.y + 10},0)`); // Push text out slightly (10px)

        // Handler for Haptic Feedback
        const handleInteraction = (event: any, d: any) => {
            if (d.data.season === currentSeason) {
                // Haptic Feedback: Short vibration for realism
                if (navigator.vibrate) {
                    navigator.vibrate(15); 
                }
                onNodeClick(d.data.id);
            }
        };

        // Invisible circle for easier touch interaction on mobile (larger hit area)
        nodeGroup.append("circle")
            .attr("r", isMobile ? 20 : 10) // Larger tap target on mobile
            .style("fill", "transparent")
            .style("cursor", "pointer")
            .on("click", handleInteraction)
            .on("touchstart", handleInteraction); // Ensure immediate response on touch

        nodeGroup.append("text")
          .attr("dy", "0.31em")
          .attr("x", (d: any) => d.x < 180 ? 6 : -6)
          .attr("text-anchor", (d: any) => d.x < 180 ? "start" : "end")
          .attr("transform", (d: any) => d.x < 180 ? null : "rotate(180)")
          .text((d: any) => d.data.name)
          .attr("class", (d: any) => `node ${d.data.season === currentSeason ? "active" : "inactive"}`)
          .style("cursor", "pointer")
          .style("font-size", isMobile ? (isLandscapeMobile ? "10px" : "10px") : "12px")
          .style("font-family", '"Space Grotesk", monospace')
          .style("fill", (d: any) => d.data.season === currentSeason ? "#ffffff" : "#444")
          .style("font-weight", (d: any) => d.data.season === currentSeason ? "bold" : "normal")
          // Add touch support directly to text as well
          .on("click", handleInteraction)
          .on("mouseover", (event: any, d: any) => {
            if (d.data.season === currentSeason && !isMobile) {
                onNodeHover(d.data.id);
            }
          });
    };

    drawChart();

    const resizeObserver = new ResizeObserver(() => {
        window.requestAnimationFrame(drawChart);
    });
    
    resizeObserver.observe(chartRef.current);

    return () => {
        resizeObserver.disconnect();
    };

  }, [nodes, recipes, currentSeason, activeNodeId]);

  return (
    <div id="chart" ref={chartRef} className="absolute inset-0 bg-transparent overflow-hidden w-full h-full">
        {/* Helper text for mobile users - Positioned higher to not conflict with radius */}
        <div className="absolute top-4 left-0 w-full text-center pointer-events-none md:hidden opacity-60 z-20">
            <span className="text-[0.6rem] text-gray-400 uppercase tracking-widest bg-black/80 px-3 py-1 rounded-full border border-gray-800 backdrop-blur-sm">
                Chạm tên để chọn
            </span>
        </div>
    </div>
  );
};
