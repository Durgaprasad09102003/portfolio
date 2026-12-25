import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProjectSection from "./components/ProjectSection/ProjectSection";
test.each([
  [true, 3],
  [false, 7],
])("renders project links immediately (featured %s)", (featured, count) => {
  const { container } = render(
    <MemoryRouter>
      <ProjectSection featured={featured} />
    </MemoryRouter>,
  );
  expect(screen.getAllByRole("article")).toHaveLength(count);
  expect(container.querySelector('a[href="#"]')).toBeNull();
});
