from pydantic import BaseModel, Field


class Entity(BaseModel):
    name: str | None = Field(description="The extracted entity name.")
    type: str = Field(
        description="The entity type (e.g., PERSON, ORGANIZATION, LOCATION)."
    )
    context: str = Field(
        description="The context in which the entity appears in the text."
    )

