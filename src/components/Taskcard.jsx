import React from "react";
import { Button, Card, CloseButton } from "@heroui/react";

const Taskcard = ({ task }) => {
  return (
    <div>
      <Card variant="danger-soft" className="w-full items-stretch md:flex-row">
        <div className="relative h-[140px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[120px] sm:w-[120px]">
          <img
            src={task.image}
            alt={task.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <Card.Header className="gap-1">
            <Card.Title className="pr-8">{task.title}</Card.Title>
            <Card.Description>{task.description}</Card.Description>
            <CloseButton
              aria-label="Close banner"
              className="absolute top-3 right-3"
            />
          </Card.Header>
          <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                Only 10 spots
              </span>
              <span className="text-xs text-muted">
                Submission ends Oct 10.
              </span>
            </div>
            <Button className="w-full sm:w-auto">Apply Now</Button>
          </Card.Footer>
        </div>
      </Card>
    </div>
  );
};

export default Taskcard;
