"""Extract OSM highway ways with complete node references for Madrid's graph."""
import json
import sys
from pathlib import Path

import osmium


def extract(source, output, bounds):
    def inside(point):
        lon, lat = point
        return (
            bounds["west"] <= lon <= bounds["east"]
            and bounds["south"] <= lat <= bounds["north"]
        )

    nodes = set()
    separator = ""
    with osmium.io.Reader(str(source), osmium.osm.NOTHING) as reader:
        timestamp = reader.header().get("osmosis_replication_timestamp")
    with output.open("w", encoding="utf-8") as file:
        file.write('{"sourceTimestamp":')
        json.dump(timestamp or None, file)
        file.write(',"elements":[')

        def append(element):
            nonlocal separator
            file.write(separator)
            json.dump(element, file, ensure_ascii=False, separators=(",", ":"))
            separator = ","

        # With locations, the regional PBF supplies the coordinates of the
        # original OSM nodes before the way is passed to the filter.
        source_ways = (
            osmium.FileProcessor(str(source))
            .with_locations()
            .with_filter(osmium.filter.KeyFilter("highway"))
        )
        for way in source_ways:
            if not way.is_way() or not all(node.location.valid() for node in way.nodes):
                continue
            coordinates = [(node.lon, node.lat) for node in way.nodes]
            flags = [inside(point) for point in coordinates]
            if not any(a and b for a, b in zip(flags, flags[1:])):
                continue
            for node, (lon, lat) in zip(way.nodes, coordinates):
                if node.ref not in nodes:
                    nodes.add(node.ref)
                    append({"type": "node", "id": node.ref, "lat": lat, "lon": lon})
            append({
                "type": "way",
                "id": way.id,
                "nodes": [node.ref for node in way.nodes],
                "tags": dict(way.tags),
            })
        file.write("]}")


if __name__ == "__main__":
    _, source_path, output_path, config_path = sys.argv
    config = json.loads(Path(config_path).read_text(encoding="utf-8"))
    extract(Path(source_path), Path(output_path), config["bounds"])
